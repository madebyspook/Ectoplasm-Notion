import { mkdir, writeFile } from 'node:fs/promises';

const source = 'https://raw.githubusercontent.com/madebyspook/brand/main/src/tokens.css';
const destination = new URL('../.generated/_tokens.scss', import.meta.url);

/** Replaces preset colors while preserving glow geometry and opacity. */
function glowPreset(tokens, name, strength) {
    const preset = tokens.match(new RegExp(`^\\s*--brand-glow-${name}:\\s*([^;]+);`, 'm'));
    if (!preset) throw new Error(`Brand CSS is missing --brand-glow-${name}`);
    return preset[1].trim().replace(/#[\da-f]{6}([\da-f]{2})?\b/gi, (_, alpha = 'ff') =>
        `rgb(from #{$color} r g b / calc(${parseInt(alpha, 16)} / 255 * ${strength}))`);
}

const response = await fetch(source, { signal: AbortSignal.timeout(15_000) });
if (!response.ok) throw new Error(`HTTP ${response.status}`);

const tokens = await response.text();

const glows = ['text', 'drop'].map(kind => `@function ${kind}-glow($color, $strength) {
    @if $strength == 2 {
        @return ${glowPreset(tokens, `${kind}-strong`, '1')};
    }

    @return ${glowPreset(tokens, `${kind}-default`, '#{$strength}')};
}`);

await mkdir(new URL('.', destination), { recursive: true });
await writeFile(destination, `${glows.join('\n\n')}\n\n${tokens}`);

console.log('Fetched Made by Spook Brand tokens');
