#!/usr/bin/env python3
"""make.py VERB [NN ...] -- God Mode's lab reports made into films for YouTube, by orrery's film directive.

  split            docs/lab.md -> docs/films/NAME-lab-report.md, one file a report, masthead in house form (never overwrites)
  still NN..       the form's posters only (form.py --still) and a contact sheet to look at
  draft NN..       still, the form put in the report without drawing loops, and lines: everything a writer needs to check
  form NN..        the diagrams animated and the form put into the report
  lines NN..       the page, and what the voice will say (OUT/NAME-lines.txt), with an estimate of the length
  film NN..        the read-along, heard back (voice run hear), checked (check.py), and refused if over 20 minutes
  finish NN..      a film that was made and then cut off: heard back, its kit, the check
  queue [--wait]   every report marked ready, in order of importance, one at a time; safe to stop and start
  ready NN..       the form is finished and its lines were read
  status           how far the series has come

tools/films/series.json is the order of importance. orrery's tools are used as they stand (ORRERY, default
~/code/orrery); the films go to orrery/output/youtube/god-mode/, which git ignores, as orrery keeps every project's.
"""
import tempfile
import fcntl, json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ORRERY = os.environ.get("ORRERY", os.path.expanduser("~/code/orrery"))
T = os.path.join(ORRERY, "tools", "report")
DOCS = os.path.join(ROOT, "docs", "films")
OUT = os.path.join(ORRERY, "output", "youtube", "god-mode")
LEDGER = os.path.join(DOCS, "produced.json")
CAP = 20 * 60
SERIES = [dict(nn=a, slug=b, title=c, why=d, rank=i + 1, name="god-mode-%s-%s" % (a, b))
          for i, (a, b, c, d) in enumerate(json.load(open(os.path.join(ROOT, "tools", "films", "series.json"))))]
MONTHS = "January February March April May June July August September October November December".split()


def entry(nn):
    return next(s for s in SERIES if s["nn"] == nn.zfill(2))


def md(s):
    return os.path.join(DOCS, s["name"] + "-lab-report.md")


def page(s):
    return md(s)[:-3] + ".html"


def out(s, tail):
    d = os.path.join(OUT, "%02d-%s" % (s["rank"], s["name"]))
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, s["name"] + tail)


def ledger():
    return json.load(open(LEDGER)) if os.path.exists(LEDGER) else {}


def record(s, **kw):
    with open(LEDGER + ".lock", "w") as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        led = ledger()
        led.setdefault(s["name"], {}).update(kw, rank=s["rank"])
        tmp = LEDGER + ".tmp"
        json.dump(led, open(tmp, "w"), indent=1, sort_keys=True)
        os.replace(tmp, LEDGER)


def run(args, **kw):
    r = subprocess.run(args, capture_output=True, text=True, **kw)
    if r.returncode:
        raise RuntimeError("%s: %s" % (os.path.basename(args[2] if len(args) > 2 else args[0]), (r.stderr or r.stdout)[-900:]))
    return r.stdout


def listings(text):
    """A long shell command in a sentence becomes "command N", and stands in a numbered listing at the end of its part of
    the report: code is left to the eye (the directive), because read aloud "make -s compare > target" is noise."""
    known, blocks = {}, []
    for part in re.split(r"(?m)^(?=#{2,3} )", text):
        mine = []

        def swap(m):
            c = m.group(1)
            if " " not in c.strip() or (len(c) <= 18 and not re.search(r"[>|&=$]", c)):
                return m.group(0)
            if c not in known:
                known[c] = len(known) + 1
                mine.append(c)
            return "command %d" % known[c]
        part = re.sub(r"`([^`\n]+)`", swap, part)
        if mine:
            part = part.rstrip() + "\n\n```sh\n" + "\n".join("# command %d\n%s" % (known[c], c) for c in mine) + "\n```\n\n"
        blocks.append(part)
    return "".join(blocks)


def split():
    text = open(os.path.join(ROOT, "docs", "lab.md")).read()
    parts = {m.group(1): m.group(0) for m in re.finditer(r"(?ms)^# (\d\d) · .*?(?=^# \d\d · |\Z)", text)}
    for s in SERIES:
        if os.path.exists(md(s)):
            continue
        p = parts[s["nn"]].rstrip().rstrip("-").rstrip()
        question = re.match(r"# \d\d · (.*)", p).group(1).strip()
        head, rest = p.split("**Abstract", 1)
        iso = re.search(r"(\d{4})-(\d\d)-(\d\d)", head)
        word = re.search(r"(\d{1,2} [A-Z][a-z]+ \d{4})", head)
        date = word.group(1) if word else "%d %s %s" % (int(iso.group(3)), MONTHS[int(iso.group(2)) - 1], iso.group(1))
        base = re.search(r"Baseline ([0-9a-f]{7,})", head)
        how = " ".join(re.findall(r"(?m)^\*([^*]+)\*\s*$", head))
        rest = re.sub(r"^[—.\-\s]*\*\*\s*", "", rest)
        rest = rest.replace("**Index Terms—**", "**Index Terms.**")
        rest = re.sub(r"\]\((?!https?:|#|/)([^)]+)\)", lambda m: "](" + os.path.normpath(os.path.join("..", m.group(1))) + ")", rest)
        rest = re.sub(r"(?m)^(\[\d+\] .*?)\s*$\n(?=\[\d+\])", r"\1\n\n", rest)
        rest = listings(rest)
        doc = ("# %s\n\n*Paul Richeson · Lab Report — IEEE Format · %s*\n\n"
               "Paul Richeson: producer, animator, writer, coder, implementer, developer, founder. Claude Code (Claude Fable 5.2) is the team pair "
               "for this edition: its form, diagrams and film. God Mode laboratory notebook, entry %d. %s MIT License, Copyright (c) 2026 Paul Richeson.\n\n"
               "**Companions:** [the laboratory notebook](../lab.md), where the entry is titled “%s”%s\n\n"
               "## Abstract\n\n**Abstract.** %s\n") % (
            s["title"], date, int(s["nn"]), how, question, "; baseline %s." % base.group(1) if base else ".", rest.strip())
        open(md(s), "w").write(doc)
        os.makedirs(os.path.join(DOCS, s["name"]), exist_ok=True)
    print("split: %d reports in %s" % (len(SERIES), DOCS))


def still(s):
    d = os.path.join(DOCS, s["name"], "form")
    print(run(["python3", "-I", os.path.join(T, "form.py"), md(s), "--still"]).strip())
    pngs = sorted(os.path.join(d, f) for f in os.listdir(d) if f.endswith(".png"))
    # Give every preview a fresh directory, including concurrent drafts.
    base = os.environ.get("SHEETS") or tempfile.gettempdir()
    os.makedirs(base, exist_ok=True)
    sheets = tempfile.mkdtemp(prefix=s["name"] + "-", dir=base)
    run(["magick", "montage"] + pngs + ["-tile", "2x4", "-geometry", "800x450+4+4", os.path.join(sheets, "sheet-%d.png")])
    print("look at:", " ".join(sorted(os.path.join(sheets, f) for f in os.listdir(sheets))))


def form(s):
    print(run(["python3", "-I", os.path.join(T, "form.py"), md(s)]).strip())


def lines(s):
    env = dict(os.environ, REPORT_BRAND="God Mode", REPORT_HOME="../lab.md")
    run(["python3", os.path.join(T, "build.py"), md(s), page(s), "God Mode %d" % int(s["nn"]), "God Mode · lab report"], env=env)
    said = run(["python3", "-I", os.path.join(T, "teleprompt.py"), page(s), "--lines"])
    open(out(s, "-lines.txt"), "w").write(said)
    words = int(re.search(r"(\d+) words to say", said).group(1))
    films = len(re.findall(r"(?m)^FILM ", said))
    est = words / 150.0 * 60 + films * 18                       # measured on report 1: 14:38 for 1,562 words, 13 films
    record(s, lines={"words": words, "films": films, "estimate_s": round(est)})
    print("%s: %d words, %d films zoomed, about %d:%02d%s\n  read: %s" % (
        s["name"], words, films, est // 60, est % 60, "  OVER 20 MINUTES" if est > CAP else "", out(s, "-lines.txt")))
    return est


def draft(s):
    still(s)
    run(["python3", "-I", os.path.join(T, "form.py"), md(s), "--no-render"])
    lines(s)


def clock(t):
    return "%d:%02d" % divmod(int(t), 60)


def kit(s):
    """What a person needs to take the film to YouTube: title, description with chapters and credits, captions, thumbnail."""
    spec = json.load(open(os.path.join(DOCS, s["name"], "form.json")))
    rec = json.load(open(out(s, ".narration.json")))
    rows = [r for r in rec["lines"] if r.get("text")]
    bare = lambda h: re.sub(r"[^a-z0-9]+", "", re.sub(r"^[IVX]+\.\s+", "", h).lower().replace("tl;dr", "tldr"))  # noqa: E731
    heads = [h for h in re.findall(r"(?m)^## (.+)$", open(md(s)).read())]
    chapters, i = [(0.0, "Title")], 0
    for h in heads:
        for j in range(i, len(rows)):
            if bare(rows[j]["text"]) == bare(h):
                i = j + 1
                if rows[j]["at"] - chapters[-1][0] >= 10:
                    chapters.append((rows[j]["at"], re.sub(r"^[IVX]+\.\s+", "", h)))
                break
    narr = open(out(s, ".txt")).read().strip().split("\n")[-1]
    title = s["title"].split(":")[0] + ": " + spec["series_title"] + " | God Mode Lab Report %d" % int(s["nn"])
    open(out(s, "-youtube.txt"), "w").write("\n".join([
        title[:100], "", "TL;DR: " + spec["tldr"], "", "Question: " + spec["question"], "", spec["summary"], "", "Chapters"]
        + ["%s %s" % (clock(a), b) for a, b in chapters] + ["", "God Mode, film %d of %d in order of importance." % (s["rank"], len(SERIES)),
        "Paul Richeson: producer, animator, writer, coder, implementer, developer, founder", "Team pair: Claude Code (Claude Fable 5.2)",
        "MIT License · Copyright (c) 2026 Paul Richeson", narr, ""]))
    st = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t % 3600 // 60, t % 60, t * 1000 % 1000)  # noqa: E731
    srt, n = [], 0
    for r in rows:                                               # a block's words in captions of at most fourteen, by their share
        w, a, d = r["text"].split(), r["at"] + r.get("late", 0), r.get("said") or 3.0
        for k in range(0, len(w), 14):
            n += 1
            srt.append("%d\n%s --> %s\n%s\n" % (n, st(a + d * k / len(w)), st(a + d * min(len(w), k + 14) / len(w)), " ".join(w[k:k + 14])))
    open(out(s, ".srt"), "w").write("\n".join(srt))
    shutil.copy(os.path.join(DOCS, s["name"], "form", "p1.png"), out(s, "-thumbnail.png"))


def film(s):
    form(s)
    est = lines(s)
    if est > CAP * 1.1:
        raise RuntimeError("estimated %.1f minutes: shorten the form" % (est / 60))
    mp4, t0 = out(s, ".mp4"), time.time()
    env = dict(os.environ, TELEPROMPT_PRESET=os.environ.get("TELEPROMPT_PRESET", "medium"))
    said = run(["nice", "-n", "10", "python3", "-I", os.path.join(T, "teleprompt.py"), page(s), mp4], env=env).strip().splitlines()[-1]
    dur = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4]))
    record(s, film={"path": mp4, "seconds": round(dur, 1), "mb": round(os.path.getsize(mp4) / 1e6, 1), "said": said,
                    "made": time.strftime("%Y-%m-%d %H:%M"), "render_s": round(time.time() - t0), "over_cap": dur > CAP}, error=None)
    finish(s, t0)


def finish(s, t0=None):
    """After the film: heard back, its kit for YouTube, the check. By itself for a film cut off here (the Mac restarted on film 16)."""
    mp4, t0 = out(s, ".mp4"), t0 or time.time()
    dur = ledger()[s["name"]]["film"]["seconds"]
    h = subprocess.run([os.path.join(ORRERY, "tools", "voice", "run"), "hear", mp4[:-4] + ".narration.wav"], capture_output=True, text=True)
    m = re.search(r"([\d.]+)% of words wrong overall; (\d+) lines over", h.stdout)
    record(s, hear={"wrong_pct": float(m.group(1)) if m else None, "lines_over": int(m.group(2)) if m else None, "text": (h.stdout or h.stderr)[:2500]})
    h2 = subprocess.run(["uv", "run", "--quiet", "--frozen", "--project", os.path.join(ORRERY, "tools", "voice"), "python",
                         os.path.join(ROOT, "tools", "films", "rehear.py"), mp4[:-4] + ".narration.wav"], capture_output=True, text=True,
                        env=dict(os.environ, ORRERY_VOICE=os.path.join(ORRERY, "tools", "voice", "voice.py")))
    record(s, second_hearing=(h2.stdout.strip() or h2.stderr.strip()[-600:]))
    kit(s)
    k = subprocess.run(["python3", "-I", os.path.join(T, "check.py"), "film", mp4, "--sheet", out(s, "-sheet.png")], capture_output=True, text=True)
    record(s, check={"ok": k.returncode == 0, "text": (k.stdout + k.stderr).strip()[-1200:]}, total_s=round(time.time() - t0))
    print("%s: %d:%02d, heard %s%% wrong, check %s, %d s to make" % (
        s["name"], dur // 60, dur % 60, m.group(1) if m else "?", "ok" if k.returncode == 0 else "LOOK", time.time() - t0), flush=True)


def queue(wait):
    lock = open(os.path.join(DOCS, ".queue.lock"), "w")
    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    while True:
        led = ledger()
        todo = [s for s in SERIES if led.get(s["name"], {}).get("ready") and not led[s["name"]].get("film") and not led[s["name"]].get("error")]
        if not todo:
            if wait and any(not led.get(s["name"], {}).get("film") and not led.get(s["name"], {}).get("error") for s in SERIES):
                time.sleep(30)
                continue
            print("queue: nothing is waiting", flush=True)
            return
        try:
            film(todo[0])
        except Exception as e:                                    # one report's fault never stops the series
            record(todo[0], error=str(e)[-900:])
            print("FAILED %s: %s" % (todo[0]["name"], e), flush=True)


def status():
    led = ledger()
    for s in SERIES:
        r = led.get(s["name"], {})
        f = r.get("film") or {}
        print("%2d  %-36s %-6s %-7s hear %-5s %s" % (s["rank"], s["name"], "ready" if r.get("ready") else "-",
              "%d:%02d" % divmod(int(f["seconds"]), 60) if f else "-", (r.get("hear") or {}).get("wrong_pct", "-"), "ERROR" if r.get("error") else ""))
    done = [r["film"]["seconds"] for r in led.values() if r.get("film")]
    print("%d of %d films, %.1f hours" % (len(done), len(SERIES), sum(done) / 3600))


if __name__ == "__main__":
    a = sys.argv[1:] or ["help"]
    if a[0] in ("split", "status"):
        globals()[a[0]]()
    elif a[0] == "queue":
        queue("--wait" in a)
    elif a[0] in ("still", "draft", "form", "lines", "film", "finish", "kit"):
        for nn in a[1:]:
            globals()[a[0]](entry(nn))
    elif a[0] == "ready":
        for nn in a[1:]:
            record(entry(nn), ready=time.strftime("%Y-%m-%d %H:%M"), error=None)
    else:
        print(__doc__)
