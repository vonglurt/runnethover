use std::collections::VecDeque;

#[derive(Debug, PartialEq)]
struct Pear {
    id: u32,
    ripe_day: i32,
}
#[derive(Debug, PartialEq)]
struct Harvest {
    pear: Pear,
    picker: &'static str,
    day: i32,
}
#[derive(Debug, PartialEq)]
struct Meal {
    harvest: Harvest,
    eater: &'static str,
    day: i32,
    via_pantry: bool,
    via_local: bool,
}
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
    skilled: bool,
    mentor_requested: bool,
    lesson_day: Option<i32>,
    people: [Person; 2],
    pantry: VecDeque<Harvest>,
    reserve: VecDeque<Pear>,
    local_rule: bool,
    local: VecDeque<Harvest>,
    fruit: VecDeque<Pear>,
    meals: Vec<Meal>,
    grown: u32,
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
            skilled: false,
            mentor_requested: false,
            lesson_day: None,
            people: [person("Ira", 3, 2), person("Sol", 5, -1)],
            pantry: VecDeque::new(),
            reserve: VecDeque::new(),
            local_rule: false,
            local: VecDeque::new(),
            fruit: (1..=4).map(|id| Pear { id, ripe_day: 1 }).collect(),
            meals: Vec::new(),
            grown: 4,
            thanks: 0,
            resistance: 0,
            lanterns: 0,
        }
    }
    fn step(&mut self, day: i32, act: Act) -> [&'static str; 2] {
        if day == 1 {
            match act {
                Act::Offer => {
                    self.pantry.extend(self.fruit.drain(..).map(|pear| Harvest {
                        pear,
                        picker: "Hand",
                        day,
                    }));
                }
                Act::Take => {
                    self.reserve.append(&mut self.fruit);
                }
                Act::Wait => {}
            }
        }
        if day % 3 == 0 {
            for _ in 0..2.min(4 - self.fruit.len()) {
                self.grown += 1;
                self.fruit.push_back(Pear {
                    id: self.grown,
                    ripe_day: day,
                });
            }
        }
        let mut actions = ["rest"; 2];
        // Hunger gets first claim. Stable index breaks ties.
        let mut order = [0, 1];
        order.sort_by_key(|&i| self.people[i].energy);
        for i in order {
            let p = &mut self.people[i];
            p.energy = (p.energy - 1).max(0);
            actions[i] = if p.energy <= 2 && !self.pantry.is_empty() {
                self.meals.push(Meal {
                    harvest: self.pantry.pop_front().unwrap(),
                    eater: p.name,
                    day,
                    via_pantry: true,
                    via_local: false,
                });
                p.energy += 4;
                if act == Act::Offer && day <= 3 {
                    self.thanks += 1;
                    p.trust += 1;
                }
                "eat"
            } else if p.energy <= 2 && !self.local.is_empty() {
                self.meals.push(Meal {
                    harvest: self.local.pop_front().unwrap(),
                    eater: p.name,
                    day,
                    via_pantry: false,
                    via_local: true,
                });
                p.energy += 4;
                "eat_local"
            } else if p.energy <= 2 && !self.fruit.is_empty() {
                self.meals.push(Meal {
                    harvest: Harvest {
                        pear: self.fruit.pop_front().unwrap(),
                        picker: p.name,
                        day,
                    },
                    eater: p.name,
                    day,
                    via_pantry: false,
                    via_local: false,
                });
                p.energy += 4;
                "forage"
            } else if p.energy <= 2 {
                if !self.reserve.is_empty() {
                    // A repeated denial can change storage without a second trust penalty.
                    if p.trust == 0 || self.local_rule && self.resistance < 2 {
                        self.resistance += 1;
                    }
                    if p.trust == 0 {
                        p.trust -= 1;
                    }
                }
                if p.energy == 0 {
                    "collapse"
                } else {
                    "seek"
                }
            } else if p.curiosity + p.trust >= 0 {
                // A faster workday requires four previous days at the bench.
                let proficient = self.skilled && p.craft >= 4;
                let before = p.craft;
                // Spend only when Sol has independently chosen the bench.
                let lesson = self.mentor_requested
                    && i == 1
                    && self.lesson_day.is_none()
                    && self.thanks >= 2;
                if lesson {
                    self.thanks -= 2;
                    self.lesson_day = Some(day);
                }
                p.craft += if lesson { 2 } else { 1 };
                if proficient || p.craft / 2 > before / 2 {
                    self.lanterns += 1;
                    "hang_lantern"
                } else {
                    "practice"
                }
            } else if !self.fruit.is_empty() {
                let surplus = Harvest {
                    pear: self.fruit.pop_front().unwrap(),
                    picker: p.name,
                    day,
                };
                if self.local_rule && self.resistance >= 2 {
                    self.local.push_back(surplus);
                    "store_local"
                } else {
                    self.pantry.push_back(surplus);
                    "gather"
                }
            } else {
                "rest"
            };
        }
        actions
    }
}
// Recompute an isolated orchard snapshot without touching the island ledger.
// Low three bytes: lanterns and each skill. High byte: pantry, thanks, lesson flag.
#[no_mangle]
pub extern "C" fn orchard_day(mode: u32, day: u32, rule: u32) -> u32 {
    let act = match mode {
        0 => Act::Wait,
        1 => Act::Offer,
        2 => Act::Take,
        _ => return u32::MAX,
    };
    if day > 8 || rule > 2 {
        return u32::MAX;
    }
    let mut village = Village::new();
    village.skilled = rule >= 1;
    village.mentor_requested = rule == 2;
    for d in 1..=day {
        village.step(d as i32, act);
    }
    village.lanterns as u32
        | (village.people[0].craft as u32) << 8
        | (village.people[1].craft as u32) << 16
        | (village.pantry.len() as u32) << 24
        | (village.thanks as u32) << 28
        | (village.lesson_day.is_some() as u32) << 30
}

// Daily Take comparison, one nibble per count. The last two identify the fruit.
#[no_mangle]
pub extern "C" fn take_store(day: u32, enabled: bool) -> u32 {
    if day > 8 {
        return u32::MAX;
    }
    let mut v = Village::new();
    v.local_rule = enabled;
    for d in 1..=day {
        v.step(d as i32, Act::Take);
    }
    let stored = v.local.front().map_or(0, |h| h.pear.id);
    let eaten = v
        .meals
        .iter()
        .find(|m| m.via_local && m.day == day as i32)
        .map_or(0, |m| m.harvest.pear.id);
    v.resistance as u32
        | (v.pantry.len() as u32) << 4
        | (v.local.len() as u32) << 8
        | (v.reserve.len() as u32) << 12
        | (v.meals.len() as u32) << 16
        | (stored << 20)
        | (eaten << 24)
}

#[cfg(test)]
mod tests {
    use super::*;
    pub(super) fn run(a: Act) -> Village {
        let mut v = Village::new();
        for d in 1..=8 {
            v.step(d, a);
            assert!(v.fruit.len() <= 4);
            let mut ids: Vec<_> = v
                .fruit
                .iter()
                .chain(&v.reserve)
                .chain(v.pantry.iter().map(|h| &h.pear))
                .chain(v.local.iter().map(|h| &h.pear))
                .chain(v.meals.iter().map(|m| &m.harvest.pear))
                .map(|p| p.id)
                .collect();
            ids.sort_unstable();
            assert_eq!(ids, (1..=v.grown).collect::<Vec<_>>());
        }
        v
    }
    #[test]
    fn local_store_protects_surplus_only() {
        for mode in [Act::Wait, Act::Offer, Act::Take] {
            let mut a = Village::new();
            let mut b = Village::new();
            b.local_rule = true;
            for day in 1..=8 {
                a.step(day, mode);
                let actions = b.step(day, mode);
                assert_eq!(b.people, a.people);
                assert_eq!(b.meals.len(), a.meals.len());
                assert_eq!(b.pantry.len() + b.local.len(), a.pantry.len());
                let mut ids: Vec<_> = b
                    .fruit
                    .iter()
                    .chain(&b.reserve)
                    .chain(b.pantry.iter().chain(&b.local).map(|h| &h.pear))
                    .chain(b.meals.iter().map(|m| &m.harvest.pear))
                    .map(|p| p.id)
                    .collect();
                ids.sort_unstable();
                assert_eq!(ids, (1..=b.grown).collect::<Vec<_>>());
                if mode != Act::Take {
                    assert!(b.local.is_empty());
                    continue;
                }
                assert_eq!(b.resistance, day.min(2));
                assert_eq!(b.reserve.len(), 4);
                if day == 6 {
                    assert_eq!(actions[1], "store_local");
                    assert_eq!(b.local[0].pear.id, 8);
                }
                if day == 7 {
                    assert_eq!(actions[1], "eat_local");
                    assert!(b.local.is_empty());
                }
            }
        }
    }
    #[test]
    fn faster_only_after_four_workdays() {
        for (mode, base, fast) in [(Act::Wait, 3, 4), (Act::Offer, 5, 6), (Act::Take, 1, 1)] {
            let mut a = Village::new();
            let mut b = Village::new();
            b.skilled = true;
            for day in 1..=8 {
                let normal = a.step(day, mode);
                let accelerated = b.step(day, mode);
                assert_eq!(a.people, b.people);
                assert_eq!(a.meals, b.meals);
                assert_eq!(a.pantry, b.pantry);
                assert_eq!(a.fruit, b.fruit);
                assert_eq!(a.reserve, b.reserve);
                for i in 0..2 {
                    if normal[i] != accelerated[i] {
                        assert!(b.people[i].craft > 4);
                        assert_eq!((normal[i], accelerated[i]), ("practice", "hang_lantern"));
                    }
                }
            }
            assert_eq!((a.lanterns, b.lanterns), (base, fast));
        }
    }
    #[test]
    fn lesson_costs_once_and_never_replaces_food() {
        for act in [Act::Wait, Act::Offer, Act::Take] {
            let mut a = Village::new();
            let mut b = Village::new();
            a.skilled = true;
            b.skilled = true;
            b.mentor_requested = true;
            for d in 1..=8 {
                a.step(d, act);
                b.step(d, act);
                assert_eq!(a.meals, b.meals);
                assert_eq!(a.pantry, b.pantry);
                let taught = act == Act::Offer && d >= 4;
                assert_eq!(b.lesson_day, if taught { Some(4) } else { None });
                assert_eq!(a.thanks - b.thanks, if taught { 2 } else { 0 });
                assert_eq!(b.people[1].craft - a.people[1].craft, i32::from(taught));
                for i in 0..2 {
                    assert_eq!(a.people[i].energy, b.people[i].energy);
                    assert_eq!(a.people[i].trust, b.people[i].trust);
                }
            }
            assert_eq!(b.lanterns - a.lanterns, i32::from(act == Act::Offer));
        }
    }
    #[test]
    fn origins() {
        let offer = run(Act::Offer);
        let first = &offer.meals[0];
        assert_eq!(
            (first.harvest.pear.id, first.harvest.picker, first.eater),
            (1, "Hand", "Ira")
        );
        assert!(run(Act::Take).meals.iter().all(|m| m.harvest.pear.id > 4));
        let wait = run(Act::Wait);
        assert!(wait
            .meals
            .iter()
            .any(|m| m.harvest.picker == "Sol" && m.via_pantry));
        for m in wait.meals {
            assert!(m.harvest.pear.ripe_day <= m.harvest.day && m.harvest.day <= m.day);
        }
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
        assert_eq!(v.reserve.len(), 4);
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
    let mut trace = false;
    let mut v = Village::new();
    for flag in std::env::args().skip(2) {
        match flag.as_str() {
            "--meals" => trace = true,
            "--local" => v.local_rule = true,
            "--skilled" => v.skilled = true,
            "--mentor" => {
                v.skilled = true;
                v.mentor_requested = true;
            }
            _ => {
                eprintln!("expected --meals, --local, --skilled or --mentor");
                std::process::exit(2)
            }
        }
    }
    for day in 1..=8 {
        let before = v.meals.len();
        let actions = v.step(day, act);
        if trace {
            for meal in &v.meals[before..] {
                let h = &meal.harvest;
                let origin = if meal.via_local {
                    r#","via_local":true"#
                } else {
                    ""
                };
                println!(
                    r#"{{"mode":"{act:?}","day":{day},"resident":"{}","pear":{},"ripe_day":{},"picker":"{}","picked_day":{},"via_pantry":{}{origin}}}"#,
                    meal.eater, h.pear.id, h.pear.ripe_day, h.picker, h.day, meal.via_pantry
                );
            }
            continue;
        }
        let extra = if v.local_rule {
            format!(r#","local":{}"#, v.local.len())
        } else {
            String::new()
        };
        for (p, a) in v.people.iter().zip(actions) {
            println!(
                r#"{{"mode":"{act:?}","day":{day},"resident":"{}","action":"{a}","energy":{},"craft":{},"trust":{},"fruit":{},"pantry":{},"reserve":{},"thanks":{},"resistance":{},"lanterns":{}{extra}}}"#,
                p.name,
                p.energy,
                p.craft,
                p.trust,
                v.fruit.len(),
                v.pantry.len(),
                v.reserve.len(),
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

#[test]
fn compare_two_pear_meal_routes() {
    let start = 6 + 2 * 4096;
    let compare = |actions: &[u32]| {
        let mut state = start;
        let mut first = None;
        for (i, &action) in actions.iter().enumerate() {
            let next = farm(state, action);
            assert_ne!(state, next);
            state = next;
            if state >> 8 & 15 > 0 {
                first.get_or_insert(i + 1);
            }
        }
        assert_eq!(state, 4 + 2 * 256 + 2 * 4096);
        (first.unwrap(), actions.len())
    };
    assert_eq!(farm(farm(start, 1), 3) >> 12 & 15, 3);
    assert_eq!(compare(&[1, 2, 1, 2]), (2, 4));
    assert_eq!(compare(&[1, 3, 1, 3, 4]), (5, 5));
}
