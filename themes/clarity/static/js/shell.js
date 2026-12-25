// The shell behind the homepage. Open it with ` or the cursor, leave with Esc.
(function () {
    const $ = id => document.getElementById(id);
    const page = $('home'), face = $('home-face'), cursor = $('home-cursor');
    const shell = $('shell'), out = $('shell-out'), form = $('shell-form');
    const prompt = $('shell-prompt'), input = $('shell-input');
    if (!page || !shell) return;

    let home = null;      // { about, writing, projects }
    let cwd = '';         // '', 'writing' or 'projects'
    let past = [], at = 0;

    // ---------- output ----------

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function print(...parts) {
        const line = el('div');
        parts.forEach(p => line.append(p));
        out.append(line);
        return line;
    }

    function link(text, url, className) {
        const a = el('a', className, text);
        a.href = url;
        return a;
    }

    function promptParts() {
        const host = el('span', 'shell-host', 'marin@marinhero.com ');
        const dir = el('span', 'shell-dir', cwd ? '~/' + cwd : '~');
        return [host, dir, ' $ '];
    }

    function drawPrompt() {
        prompt.replaceChildren(...promptParts());
    }

    // ---------- files ----------

    const isDir = node => Boolean(node && node.files);

    // Returns { dir } for a directory, { file } for a file, or null.
    function resolve(path) {
        let parts = cwd ? [cwd] : [];
        if (/^[~/]/.test(path)) parts = [];
        for (const p of path.replace(/^~/, '').split('/')) {
            if (!p || p === '.') continue;
            if (p === '..') parts.pop(); else parts.push(p);
        }
        if (!parts.length) return { dir: '' };
        const [first, second] = parts;
        if (parts.length > 2) return null;
        const has = name => Object.prototype.hasOwnProperty.call(home, name);
        if (has(first) && isDir(home[first])) {
            if (!second) return { dir: first };
            const file = home[first].files.find(f => f.name === second || f.name === second + '.md');
            return file ? { file } : null;
        }
        return !second && (first === 'about' || first === 'about.md') ? { file: home.about } : null;
    }

    function list(dir) {
        if (dir) return home[dir].files.map(f => ({ name: f.name, url: f.url }));
        return Object.keys(home).sort().map(k => isDir(home[k])
            ? { name: k + '/', url: home[k].url, dir: true }
            : { name: home[k].name, url: home[k].url });
    }

    // ---------- commands ----------

    const commands = {
        help() {
            [['ls', 'list files'], ['cd', 'change directory'], ['cat', 'print a file'],
             ['open', 'go to a page'], ['fetch', 'system info'], ['theme', 'switch light and dark'],
             ['clear', 'clear the screen'], ['exit', 'back to the page (Esc)']]
                .forEach(([name, what]) => print(el('span', 'shell-key', name.padEnd(8)), what));
        },
        ls(args) {
            const path = args.find(a => !a.startsWith('-')) || '';
            const found = path ? resolve(path) : { dir: cwd };
            if (!found) return print(`ls: ${path}: No such file or directory`);
            const row = print();
            row.className = 'shell-ls';
            (found.file ? [found.file] : list(found.dir))
                .forEach(f => row.append(link(f.name, f.url, f.dir ? 'shell-dir' : '')));
        },
        cd([path = '~']) {
            const found = resolve(path);
            if (!found) return print(`cd: no such file or directory: ${path}`);
            if (found.file) return print(`cd: not a directory: ${path}`);
            cwd = found.dir;
        },
        cat(args) {
            if (!args.length) return print('usage: cat file');
            args.forEach(path => {
                const found = resolve(path);
                if (!found) return print(`cat: ${path}: No such file or directory`);
                if (!found.file) return print(`cat: ${path}: Is a directory`);
                print(found.file.text.trim());
            });
        },
        open([path]) {
            if (!path) return print('usage: open file');
            const found = resolve(path);
            if (!found) return print(`open: ${path}: No such file or directory`);
            location.href = found.file ? found.file.url : found.dir ? home[found.dir].url : '/';
        },
        pwd() { print('/home/marin' + (cwd ? '/' + cwd : '')); },
        whoami() { print('Marín Alcaraz'); },
        echo(args) { print(args.join(' ')); },
        sudo() { print('marin is not in the sudoers file.  This incident will be reported.'); },
        fetch() {
            const box = print();
            box.className = 'shell-fetch';
            const art = el('pre', 'shell-art', [
                ' __  __ ', '|  \\/  |', '| |\\/| |', '| |  | |', '|_|  |_|'
            ].join('\n'));
            art.setAttribute('aria-hidden', 'true');
            const info = el('div');
            [['Host', 'marinhero.com'], ['Shell', 'zsh'], ['Font', 'IBM Plex Mono'],
             ['Code', 'Go, TypeScript'], ['Posts', String(home.writing.files.length)],
             ['Offline', 'Rueda de Casino, bikes']]
                .forEach(([k, v]) => {
                    const row = el('div');
                    row.append(el('span', 'shell-key', k.padEnd(9)), v);
                    info.append(row);
                });
            const colors = el('div', 'shell-colors');
            ['#555555', '#CD0000', '#00CD00', '#CDCD00', '#0000EE', '#CD00CD', '#00CDCD', '#E5E5E5']
                .forEach(c => { const s = el('span'); s.style.background = c; colors.append(s); });
            info.append(colors);
            box.append(art, info);
        },
        theme() { $('theme-toggle').click(); },
        clear() { out.replaceChildren(); },
        exit() { close(); }
    };
    const names = Object.keys(commands).sort();

    function run(text) {
        print(...promptParts(), text);
        const [name, ...args] = text.trim().split(/\s+/);
        if (name) {
            past.push(text.trim());
            if (Object.prototype.hasOwnProperty.call(commands, name)) commands[name](args);
            else print(`zsh: command not found: ${name}`);
        }
        at = past.length;
        drawPrompt();
        shell.scrollTop = shell.scrollHeight;
    }

    function complete() {
        const words = input.value.split(/\s+/);
        const word = words[words.length - 1];
        let base = '', options;
        if (words.length === 1) {
            options = names;
        } else {
            const slash = word.lastIndexOf('/') + 1;
            base = word.slice(0, slash);
            const found = base ? resolve(base) : { dir: cwd };
            options = found && found.dir !== undefined ? list(found.dir).map(f => f.name) : [];
        }
        const typed = word.slice(base.length);
        const hits = options.filter(o => o.startsWith(typed));
        if (!hits.length) return;
        let shared = hits[0];
        while (!hits.every(h => h.startsWith(shared))) shared = shared.slice(0, -1);
        if (hits.length > 1 && shared === typed) {
            print(...promptParts(), input.value);
            print(hits.join('  '));
            shell.scrollTop = shell.scrollHeight;
        }
        words[words.length - 1] = base + shared + (hits.length === 1 && !shared.endsWith('/') ? ' ' : '');
        input.value = words.join(' ');
    }

    // ---------- open and close ----------

    async function open() {
        if (!shell.hidden) return;
        face.classList.add('is-away');
        face.inert = true;
        shell.hidden = false;
        input.focus();
        if (home) return;
        drawPrompt();
        try {
            const res = await fetch(page.dataset.files);
            if (!res.ok) throw new Error(res.status);
            home = await res.json();
            print('Type help for commands, exit to go back.');
        } catch (err) {
            print("Couldn't load the files. Reload the page to try again.");
        }
    }

    function close() {
        shell.hidden = true;
        face.classList.remove('is-away');
        face.inert = false;
        cursor.focus({ preventScroll: true });
    }

    cursor.hidden = false;
    cursor.addEventListener('click', open);

    document.addEventListener('keydown', e => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (shell.hidden && (e.key === '`' || e.code === 'Backquote')) {
            e.preventDefault();
            open();
        } else if (!shell.hidden && e.key === 'Escape') {
            close();
        }
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        if (!home) return;
        const text = input.value;
        input.value = '';
        run(text);
    });

    input.addEventListener('keydown', e => {
        if (!home) return;
        if (e.key === 'Tab' && !e.shiftKey && input.value) {
            e.preventDefault();
            complete();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            at = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? -1 : 1)));
            input.value = past[at] || '';
        } else if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            commands.clear();
        } else if (e.ctrlKey && e.key === 'c' && input.selectionStart === input.selectionEnd) {
            e.preventDefault();
            print(...promptParts(), input.value + '^C');
            input.value = '';
        } else if (e.ctrlKey && e.key === 'd' && !input.value) {
            e.preventDefault();
            close();
        }
    });

    // Clicking anywhere in the shell focuses the prompt, unless selecting text.
    shell.addEventListener('click', e => {
        if (!e.target.closest('a') && !String(getSelection())) input.focus({ preventScroll: true });
    });
})();
