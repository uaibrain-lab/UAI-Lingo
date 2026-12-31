"""Grava em MP3, com voz neural gratuita (Piper), cada frase listada por tools/collect-speech.mjs.

Roda no CI (precisa das vozes, baixadas do repositório oficial do Piper). Só grava o que falta,
então cada execução é rápida depois da primeira. Escreve audio/index.json com as frases gravadas.
Vozes (licenças livres): inglês LJSpeech (domínio público), francês SIWIS (CC BY 4.0), espanhol davefx (CC0).
"""
import json, os, subprocess, sys, tempfile, wave

VOICES = {"en": "en_US-ljspeech-medium", "fr": "fr_FR-siwis-medium", "es": "es_ES-davefx-medium"}
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
audio_dir = os.path.join(root, "audio")
voices_dir = sys.argv[2] if len(sys.argv) > 2 else "/tmp/voices"
items = [json.loads(line) for line in open(sys.argv[1], encoding="utf-8") if line.strip()]

from piper.voice import PiperVoice  # noqa: E402

loaded = {}
def voice(lang):
    if lang not in loaded:
        loaded[lang] = PiperVoice.load(os.path.join(voices_dir, VOICES[lang] + ".onnx"))
    return loaded[lang]

def synth(v, text, path):
    with wave.open(path, "wb") as w:
        if hasattr(v, "synthesize_wav"):
            v.synthesize_wav(text, w)
        else:
            v.synthesize(text, w)

made = failed = 0
index = {lang: [] for lang in VOICES}
for it in items:
    lang, key, text = it["lang"], it["key"], it["text"]
    target = os.path.join(audio_dir, lang, key + ".mp3")
    if not os.path.exists(target):
        os.makedirs(os.path.dirname(target), exist_ok=True)
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
            wav = tmp.name
        try:
            synth(voice(lang), text, wav)
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ac", "1", "-ar", "22050",
                            "-codec:a", "libmp3lame", "-b:a", "32k", target], check=True)
            made += 1
        except Exception as e:  # uma frase ruim não derruba as outras
            failed += 1
            print("falhou", lang, key, repr(text)[:80], e, file=sys.stderr)
            if os.path.exists(target):
                os.remove(target)
        finally:
            os.remove(wav)
    if os.path.exists(target):
        index[lang].append(key)

for lang in index:
    index[lang] = sorted(set(index[lang]))
with open(os.path.join(audio_dir, "index.json"), "w", encoding="utf-8") as f:
    json.dump({"version": 1, **index}, f, separators=(",", ":"))
print(f"novas: {made}, falhas: {failed}, total: {sum(len(v) for v in index.values())}")
