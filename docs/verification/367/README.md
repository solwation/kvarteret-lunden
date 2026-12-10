# Djupdämpning i Höje å, #367

Chromium med SwiftShader visade samma gädda från samma strandkamera vid 10 % och 95 % av djupet. Den djupa fisken gav 13,3 % av den grunda fiskens summerade pixelavvikelse mot vatten utan fisk. Det ordinarie simsteget gav både låg och hög dämpning i samma instansbatch. Chromium rapporterade inga WebGL-fel.

![Grund gädda från stranden](grund.png)

![Djup gädda från samma kamera](djup.png)

`npm test`, `npm run test:node` och `npm run build` passerade med projektets Node 22 för Node-sviten och bygget. `node tools/riverfish-check.mjs` kontrollerade 6 282 fisklägen och 827 ringar, simning, determinism och det befintliga ritgränsvärdet.
