import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
console.log(execFileSync(process.execPath,[fileURLToPath(new URL('./preload-list.mjs',import.meta.url)),'--check'],{encoding:'utf8'}).trim());
