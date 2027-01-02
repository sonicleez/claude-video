import subprocess as s,numpy as np,faster_whisper as f,sys
m=f.WhisperModel("large-v3-turbo",device="cpu",compute_type="int8")
a=np.frombuffer(s.run(["ffmpeg","-v","error","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
for x in m.transcribe(a,language="vi",word_timestamps=True,vad_filter=True,condition_on_previous_text=False)[0]:print(' '.join(f"{w.word.strip()}@{w.start:.1f}" for w in x.words),f"end {x.end:.1f}")
