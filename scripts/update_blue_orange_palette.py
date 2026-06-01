from pathlib import Path
import re

repo = Path('c:/Vet')
patterns = [
    (r'primary-teal', 'primary-blue'),
    (r'dark:text-teal-400', 'dark:text-primary-blue-light'),
    (r'dark:text-teal-300', 'dark:text-primary-blue-light'),
    (r'text-teal-200', 'text-primary-blue-light'),
    (r'dark:border-teal-900(/\d+)?', r'dark:border-primary-blue-dark\1'),
    (r'dark:bg-teal-950(/\d+)?', r'dark:bg-primary-blue-dark\1'),
    (r'dark:hover:bg-teal-950(/\d+)?', r'dark:hover:bg-primary-blue-dark\1'),
    (r'dark:hover:text-teal-300', 'dark:hover:text-primary-blue-light'),
    (r'hover:text-teal-400', 'hover:text-primary-blue-light'),
    (r'dark:focus:ring-teal-500/40', 'dark:focus:ring-primary-blue-light/40'),
    (r'dark:border-teal-800', 'dark:border-primary-blue-dark'),
    (r'dark:hover:bg-teal-950/20', 'dark:hover:bg-primary-blue-dark/20'),
    (r'text-teal-400', 'text-primary-blue-light'),
    (r'text-teal-300', 'text-primary-blue-light'),
    (r'bg-teal-950/30', 'bg-primary-blue-dark/30'),
    (r'bg-teal-950/20', 'bg-primary-blue-dark/20'),
    (r'bg-teal-900', 'bg-primary-blue-dark'),
    (r'dark:bg-teal-950/10', 'dark:bg-primary-blue-dark/10'),
    (r'dark:bg-teal-950/30', 'dark:bg-primary-blue-dark/30'),
    (r'dark:bg-teal-950/20', 'dark:bg-primary-blue-dark/20'),
    (r'dark:focus:ring-teal-500', 'dark:focus:ring-primary-blue-light'),
]

for path in repo.rglob('*.*'):
    if path.suffix.lower() not in {'.tsx', '.ts', '.css'}:
        continue
    text = path.read_text(encoding='utf-8')
    new_text = text
    for pat, repl in patterns:
        new_text = re.sub(pat, repl, new_text)
    if new_text != text:
        path.write_text(new_text, encoding='utf-8')
        print('updated', path)
