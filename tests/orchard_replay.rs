use std::process::Command;

#[test]
fn preserve_original_orchard_replay() {
    let mut replay = Vec::new();
    for mode in ["wait", "offer", "take"] {
        let out = Command::new(env!("CARGO_BIN_EXE_runneth-over"))
            .arg(mode)
            .output()
            .unwrap();
        assert!(out.status.success());
        replay.extend(out.stdout);
    }
    assert_eq!(
        String::from_utf8(replay).unwrap(),
        include_str!("../docs/traces.jsonl")
    );
}
