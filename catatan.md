Catatan:

1. npm init vite@latest . (React, Typescript)
2. npm install
3. npm install tailwindcss @tailwindcss/vite axios zod react-hook-form react-router-dom @tanstack/react-start @tanstack/react-router
4. npm install -D eslint prettier eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-import eslint-plugin-jsx-a11y typescript-eslint
5. npm install -D husky lint-staged @commitlint/cli @commitlint/config-conventional
6. Create .eslintrc.cjs, .prettierrc, .vscode/settings.json

   ====== Create .husky folder ========

7. Create commitlint.config.cjs
8. git init, git config core.hooksPath .husky
9. printf '#!/bin/sh\n. "$(dirname "$0")/\_/husky.sh"\nnpx lint-staged\n' > .husky/pre-commit (Create pre-commit file)
10. chmod +x .husky/pre-commit (Make pre-commit file executable)
11. printf '#!/bin/sh\n. "$(dirname "$0")/\_/husky.sh"\nnpx --no -- commitlint --edit "$1"\n' > .husky/commit-msg (Create commit-msg file)
12. chmod +x .husky/commit-msg (Make commit-msg file executable)
13. mkdir .husky/\_
14. printf '#!/bin/sh\n' > .husky/\_/husky.sh (Create husky.sh file)
15. chmod +x .husky/\_/husky.sh (Make husky.sh file executable)
16. "prepare": "husky" (package.json)
17. "lint-staged": {
    "\*.{ts,tsx,js,jsx}": [
    "eslint --fix",
    "prettier --write"
    ]
    } (package.json)

    ======= End of Create .husky folder ========

18. npx storybook@latest init > Recommended
