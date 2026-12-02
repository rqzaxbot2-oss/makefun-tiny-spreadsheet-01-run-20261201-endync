import f from'node:fs'
import z from'node:zlib'
Function('f',z.brotliDecompressSync(f.readFileSync(import.meta.dirname+'/b'))+'')(f)