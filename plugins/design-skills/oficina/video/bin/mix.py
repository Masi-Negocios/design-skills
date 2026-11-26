# mix.py — a cadeia de áudio do reels, num lugar só.
# montar4.py monta o filme com ela; medir-som.py separa as hastes (voz, efeitos, música) com
# a MESMA cadeia para medir o nível de cada uma. Mexeu aqui, mudou nos dois.

VOZ = "aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6"
FX = "aresample=48000,volume=0.75"
FINAL = "alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000"

def musica(mus, dur):
    """(pré, sidechain) da trilha: volume + fades, e a voz abaixando a trilha quando ela fala.
    ratio alto + threshold baixo: com voz a trilha cai ~`abaixa` dB."""
    fim = (dur or 60) - 1.4
    abaixa = mus.get("abaixa", 11)
    pre = (f"aresample=48000,volume={mus.get('volume', -24)}dB,afade=t=in:d=0.6,"
           f"afade=t=out:st={fim:.2f}:d=1.4")
    side = f"sidechaincompress=threshold=0.07:ratio={max(2, abaixa):.1f}:attack=25:release=450:makeup=1"
    return pre, side

def grafo(mus, dur, iv=1, ifx=2, im=3):
    """filtro completo → [a]. iv/ifx/im = índice de entrada da voz, dos efeitos e da música."""
    f = f"[{iv}:a]{VOZ},asplit=2[voz][chave];[{ifx}:a]{FX}[fx];"
    if mus:
        pre, side = musica(mus, dur)
        return f + (f"[{im}:a]{pre}[m];[m][chave]{side}[mb];"
                    f"[voz][fx][mb]amix=inputs=3:normalize=0,{FINAL}[a]")
    return f + f"[chave]anullsink;[voz][fx]amix=inputs=2:normalize=0,{FINAL}[a]"
