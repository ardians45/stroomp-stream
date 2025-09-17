# IDE Rules Document: Stroomp Livestreaming Platform

---

## 1. Purpose

This document defines the IDE setup and usage rules for the **Stroomp Livestreaming Platform** project. It ensures all developers use consistent tools, extensions, and configurations to maintain code quality, reduce friction, and streamline collaboration.

---

## 2. Recommended IDE

We recommend using **Visual Studio Code** for this project because:

- It's free and open-source
- Excellent TypeScript and React support
- Large ecosystem of extensions
- Built-in Git integration
- Strong IntelliSense and debugging capabilities
- Works well with Next.js projects

---

## 3. Required Extensions

Install these essential extensions in VS Code:

1. **ESLint** - For real-time linting and error detection
2. **Prettier** - For automatic code formatting
3. **TypeScript Importer** - For easier import management
4. **GitLens** - For enhanced Git capabilities
5. **Tailwind CSS IntelliSense** - For Tailwind CSS class suggestions
6. **Drizzle Kit** - For database schema management
7. **Better Comments** - For improved code commenting

---

## 4. IDE Configuration

### VS Code Settings

Add these settings to your `.vscode/settings.json` file:

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.preferences.importModuleSpecifierEnding": "auto",
  "emmet.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "tailwindCSS.emmetCompletions": true,
  "tailwindCSS.classAttributes": ["class", "className", "ngClass"],
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

### Extensions Recommendations

Create a `.vscode/extensions.json` file with these recommendations:

```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "bradlc.vscode-tailwindcss",
    "github.vscode-pull-request-github",
    "eamodio.gitlens",
    "ms-azuretools.vscode-docker"
  ]
}
```

---

## 5. Code Formatting and Linting

### Prettier Configuration

The project includes a `.prettierrc` file with these settings:

```json
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false
}
```

### ESLint Configuration

ESLint is configured through `eslint.config.mjs` to enforce code quality rules and best practices for TypeScript and React/Next.js development.

---

## 6. Git Integration

Use VS Code's built-in Git features for:

1. **Source Control Panel** - View changed files and commit history
2. **Inline Blame** - See who last modified each line
3. **Branch Management** - Switch between branches easily
4. **Conflict Resolution** - Handle merge conflicts with the built-in tool

Enable these Git settings in VS Code:

```json
{
  "git.autofetch": true,
  "git.confirmSync": false,
  "git.showCommitInputInSingleLine": true
}
```

---

## 7. Debugging

### Next.js Debugging Configuration

Create a `.vscode/launch.json` file for debugging:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev",
      "serverReadyAction": {
        "pattern": "started server on .+, url: (.+)",
        "uriFormat": "%s",
        "action": "debugWithChrome"
      }
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}"
    },
    {
      "name": "Next.js: debug full stack",
      "type": "composite",
      "configurations": ["Next.js: debug server-side", "Next.js: debug client-side"]
    }
  ]
}
```

---

## 8. Database Development

For database development with Drizzle ORM:

1. Use the **Drizzle Kit** extension for schema visualization
2. Run `npm run db:studio` to open Drizzle Studio for database browsing
3. Use the integrated terminal for running database commands:
   - `npm run db:generate` - Generate migrations
   - `npm run db:push` - Push schema changes
   - `npm run db:migrate` - Run migrations

---

## 9. Docker Integration

For Docker development:

1. Use the **Docker** extension for container management
2. Use the integrated terminal for Docker commands:
   - `npm run docker:up` - Start all services
   - `npm run docker:down` - Stop all services
   - `npm run db:up` - Start database only

---

## 10. Project-Specific Shortcuts

Set up these keybindings in VS Code for faster development:

1. **Ctrl+Shift+D** - Open Drizzle Studio
2. **Ctrl+Shift+T** - Open new terminal
3. **Ctrl+Shift+R** - Restart development server
4. **Ctrl+Shift+F** - Format document

Add to `.vscode/keybindings.json`:

```json
[
  {
    "key": "ctrl+shift+d",
    "command": "workbench.action.terminal.sendSequence",
    "args": {
      "text": "npm run db:studio\u000D"
    }
  },
  {
    "key": "ctrl+shift+r",
    "command": "workbench.action.terminal.sendSequence",
    "args": {
      "text": "npm run dev\u000D"
    }
  }
]
```

---

## 11. Conclusion

By following these IDE rules, all developers working on the **Stroomp Livestreaming Platform** will have a consistent, efficient development environment that helps maintain code quality and reduces friction during collaboration. Regularly review and update this document as new tools and best practices emerge.