"""rehear.py NARRATION.wav [worst] -- a second hearing, run in orrery's voice environment.

`voice run hear` gives Whisper a whole block at once, and on a long run of table numbers Whisper can lose the thread and
write nonsense over clear speech (report 1, 15 December 2026: 96% "wrong", and every word there when heard in pieces).
So each line the first hearing doubts is heard again six seconds at a time, and only what is still wrong is reported."""
import json, os, re, sys
os.environ["HF_HUB_OFFLINE"] = "1"
import importlib.util
import numpy as np
import soundfile as sf
here = os.environ["ORRERY_VOICE"]
spec = importlib.util.spec_from_file_location("voice", here)
voice = importlib.util.module_from_spec(spec)
spec.loader.exec_module(voice)
from mlx_audio.stt.utils import load_model


def wrong(ref, heard):
    d = list(range(len(heard) + 1))
    for i, r in enumerate(ref, 1):
        prev, d[0] = d[0], i
        for j, h in enumerate(heard, 1):
            prev, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prev + (r != h))
    return d[-1] / max(1, len(ref))


wav, worst = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.25
rec = json.load(open(wav[:-4] + ".json"))
track, sr = sf.read(wav, dtype="float32")
asr = load_model(voice.HEAR[0])
tmp = str(voice.CACHE / ("rehear-%d.wav" % os.getpid()))


def hear(a, b):
    sf.write(tmp, track[int(a * sr):int(b * sr)], sr)
    return asr.generate(tmp).text


left = cleared = 0
for r in rec["lines"]:
    if not r.get("text"):
        continue
    at, said = r["at"] + r.get("late", 0), r.get("said") or 3.0
    ref = voice.plain_words(r.get("words") or r["text"])
    if wrong(ref, voice.plain_words(hear(at, at + said + 0.25))) <= worst:
        continue
    n = max(1, round(said / 6.0))
    text = " ".join(hear(at + k * said / n, at + (k + 1) * said / n + 0.3) for k in range(n))
    e = wrong(ref, voice.plain_words(text))
    if e <= worst + 0.1:            # a cut can split a word: a little more is allowed in pieces
        cleared += 1
        continue
    left += 1
    print("%.0f%% at %.1fs said: %s | heard: %s" % (100 * e, at, " ".join(ref)[:220], " ".join(text.split())[:220]))
os.remove(tmp)
print("second hearing: %d cleared, %d still doubtful" % (cleared, left))
