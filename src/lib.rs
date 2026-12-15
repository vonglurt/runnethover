#[derive(Debug, Clone, Copy, PartialEq)]
enum Act {
    Wait,
    Offer,
    Take,
}
#[derive(Debug, PartialEq)]
struct Person {
    name: &'static str,
    energy: i32,
    craft: i32,
    curiosity: i32,
    trust: i32,
}
#[derive(Debug, PartialEq)]
struct Village {
    people: [Person; 2],
    pantry: i32,
    reserve: i32,
    fruit: i32,
    thanks: i32,
    resistance: i32,
    lanterns: i32,
}
impl Village {
    fn new() -> Self {
        let person = |name, energy, curiosity| Person {
            name,
            energy,
            curiosity,
            craft: 0,
            trust: 0,
        };
        Self {
            people: [person("Ira", 3, 2), person("Sol", 5, -1)],
            pantry: 0,
            reserve: 0,
            fruit: 4,
            thanks: 0,
            resistance: 0,
            lanterns: 0,
        }
    }
    fn step(&mut self, day: i32, act: Act) -> [&'static str; 2] {
        if day == 1 {
            match act {
                Act::Offer => {
                    self.pantry += self.fruit;
                    self.fruit = 0
                }
                Act::Take => {
                    self.reserve += self.fruit;
                    self.fruit = 0
                }
                Act::Wait => {}
            }
        }
        if day % 3 == 0 {
            self.fruit = (self.fruit + 2).min(4)
        }
        let mut actions = ["rest"; 2];
        // Hunger gets first claim. Stable index breaks ties.
        let mut order = [0, 1];
        order.sort_by_key(|&i| self.people[i].energy);
        for i in order {
            let p = &mut self.people[i];
            p.energy = (p.energy - 1).max(0);
            actions[i] = if p.energy <= 2 && self.pantry > 0 {
                self.pantry -= 1;
                p.energy += 4;
                if act == Act::Offer && day <= 3 {
                    self.thanks += 1;
                    p.trust += 1;
                }
                "eat"
            } else if p.energy <= 2 && self.fruit > 0 {
                self.fruit -= 1;
                p.energy += 4;
                "forage"
            } else if p.energy <= 2 {
                if self.reserve > 0 && p.trust == 0 {
                    p.trust -= 1;
                    self.resistance += 1;
                }
                if p.energy == 0 {
                    "collapse"
                } else {
                    "seek"
                }
            } else if p.curiosity + p.trust >= 0 {
                p.craft += 1;
                if p.craft % 2 == 0 {
                    self.lanterns += 1;
                    "hang_lantern"
                } else {
                    "practice"
                }
            } else if self.fruit > 0 {
                self.fruit -= 1;
                self.pantry += 1;
                "gather"
            } else {
                "rest"
            };
        }
        actions
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    pub(super) fn run(a: Act) -> Village {
        let mut v = Village::new();
        for d in 1..=8 {
            v.step(d, a);
            assert!(v.pantry >= 0 && (0..=4).contains(&v.fruit));
        }
        v
    }
    #[test]
    fn replay() {
        assert_eq!(run(Act::Offer), run(Act::Offer))
    }
    #[test]
    fn choice() {
        let mut v = Village::new();
        assert_eq!(v.step(1, Act::Offer), ["eat", "rest"]);
        assert_eq!(v.thanks, 1);
    }
    #[test]
    fn scarcity() {
        let v = run(Act::Take);
        assert_eq!(v.reserve, 4);
        assert!(v.resistance > 0);
        assert_eq!(v.thanks, 0)
    }
    #[test]
    fn independent_creation() {
        assert!(run(Act::Wait).lanterns > 0)
    }
}
#[test]
fn gift_unlocks_practice() {
    assert!(tests::run(Act::Offer).people[1].craft > tests::run(Act::Wait).people[1].craft)
}
pub fn orchard_cli() {
    let act = match std::env::args().nth(1).as_deref() {
        Some("wait") => Act::Wait,
        Some("take") => Act::Take,
        Some("offer") | None => Act::Offer,
        _ => {
            eprintln!("expected wait, offer or take");
            std::process::exit(2)
        }
    };
    let mut v = Village::new();
    for day in 1..=8 {
        let actions = v.step(day, act);
        for (p, a) in v.people.iter().zip(actions) {
            println!(
                r#"{{"mode":"{act:?}","day":{day},"resident":"{}","action":"{a}","energy":{},"craft":{},"trust":{},"fruit":{},"pantry":{},"reserve":{},"thanks":{},"resistance":{},"lanterns":{}}}"#,
                p.name,
                p.energy,
                p.craft,
                p.trust,
                v.fruit,
                v.pantry,
                v.reserve,
                v.thanks,
                v.resistance,
                v.lanterns
            );
        }
    }
}

// Each tick is 1/60 s. State is elapsed approach and drinking time.
// A completed drink is absorbing, so moving the stone cannot farm rewards.
#[no_mangle]
pub extern "C" fn advance(tick: u32, clear: bool, thirsty: bool) -> u32 {
    if !thirsty || tick >= 240 {
        tick
    } else if clear {
        tick + 1
    } else {
        0
    }
}
#[test]
fn blocked() {
    assert_eq!(advance(0, false, true), 0)
}
#[test]
fn content() {
    assert_eq!(advance(0, true, false), 0)
}
#[test]
fn drinks_once() {
    let mut t = 0;
    for _ in 0..600 {
        t = advance(t, true, true)
    }
    assert_eq!(t, 240);
    assert_eq!(advance(t, false, true), 240)
}

// Farm ledger. Each command returns a complete value. No hidden global state.
// Low nibbles are fruit on tree, basket, meals, stocked fish, and gratitude.
#[no_mangle]
pub extern "C" fn farm(state: u32, action: u32) -> u32 {
    let tree = state & 15;
    let basket = (state >> 4) & 15;
    let meals = (state >> 8) & 15;
    let fish = (state >> 12) & 15;
    let thanks = (state >> 16) & 15;
    match action {
        1 if tree > 0 && basket < 8 => state - 1 + 16,
        2 if basket > 0 && meals < 12 => state - 16 + 256,
        3 if basket > 0 && fish < 8 => state - 16 + 4096,
        4 if fish >= 4 && meals <= 10 => state - 8192 + 512,
        5 if tree < 6 => state + 1,
        6 if meals > 0 && thanks < 15 => state - 256 + 65536,
        _ => state,
    }
}
#[test]
fn orchard_to_water() {
    let s = 6 + 2 * 4096;
    assert_eq!(farm(s, 3), s);
    assert_eq!(farm(s, 4), s);
    let fed = farm(farm(farm(farm(s, 1), 1), 3), 3);
    assert_eq!(fed, 4 + 4 * 4096);
    assert_eq!(farm(fed, 4), 4 + 512 + 2 * 4096);
}
#[test]
fn village_meals() {
    let s = farm(farm(1, 1), 2);
    assert_eq!(s, 256);
    assert_eq!(farm(s, 6), 65536);
    assert_eq!(farm(0, 6), 0);
    assert_eq!(farm(6, 5), 6);
}
