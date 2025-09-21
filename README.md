# FinTrackAI - Financial Tracking Application with AI

A modern full-stack financial tracking application built with React, TypeScript, and AI integration for smart expense management.

## 🚀 Features

- **Expense Dashboard**: Interactive charts and analytics for expense tracking
- **AI Categorization Engine**: Automatically categorizes transactions using AI
- **OCR Bill Scanner**: Scan and extract data from receipts and bills
- **SMS Transaction Parser**: Parse transaction data from SMS messages
- **Smart Price Comparison**: Compare prices across different vendors
- **Intelligent Nudges**: AI-powered financial recommendations
- **Real-time Analytics**: Live expense tracking and budget monitoring

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Radix UI** components
- **Recharts** for data visualization
- **Framer Motion** for animations

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **OpenAI API** integration
- **WebSocket** support

### Development Tools
- **ESBuild** for bundling
- **PostCSS** for CSS processing
- **Cross-env** for environment variables

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **Git** (for cloning the repository)
- **VS Code** (recommended for development)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd FinTrackAI
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration (Optional)
The application uses in-memory storage by default, so no database setup is required for basic functionality.

If you want to use AI features, create a `.env` file in the root directory:
```bash
# Optional: Add your OpenAI API key for AI features
OPENAI_API_KEY=your_openai_api_key_here
```

## 🚀 Running the Application

### Method 1: Command Line
1. **Start the Development Server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:5000
   ```

### Method 2: VS Code Debugging
1. Open the project in **VS Code**
2. Go to **Run and Debug** (Ctrl+Shift+D)
3. Select **"Launch FinTrackAI in Chrome"**
4. Press **F5** or click the **Play** button

The application will automatically open in Chrome at `http://localhost:5000`

## 📁 Project Structure

```
FinTrackAI/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── lib/            # Utility libraries
│   │   └── pages/          # Page components
│   └── index.html
├── server/                 # Backend Express application
│   ├── index.ts            # Main server file
│   ├── routes.ts           # API routes
│   ├── storage.ts          # Data storage logic
│   └── vite.ts             # Vite development setup
├── shared/                 # Shared TypeScript types
│   └── schema.ts
├── .vscode/                # VS Code configuration
│   ├── launch.json         # Debugger configuration
│   └── tasks.json          # Task runner configuration
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run TypeScript type checking
npm run check

# Push database schema (if using external DB)
npm run db:push
```

## 🐛 Troubleshooting

### Common Issues

**1. Port 5000 already in use:**
```bash
# Kill any process using port 5000
netstat -ano | findstr :5000
# Then kill the process ID shown
taskkill /PID <process_id> /F
```

**2. Dependencies not installing:**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**3. VS Code debugger not working:**
- Make sure you're in the correct directory: `FinTrackAI/`
- Ensure the server is not already running
- Try running `npm run dev` manually first

**4. TypeScript errors:**
```bash
# Run type checking
npm run check
```

### Windows-Specific Issues

**PowerShell Execution Policy:**
If you get execution policy errors, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Directory Path Issues:**
Always use the full path when navigating:
```powershell
cd "C:\path\to\your\FinTrackAI"
```

## 🔗 API Endpoints

The server exposes the following endpoints:

- `GET /` - Serves the React application
- `GET /api/*` - API routes (defined in `server/routes.ts`)

## 🎨 UI Components

The application uses a comprehensive set of UI components located in `client/src/components/ui/`:

- Buttons, Forms, Inputs
- Charts and Data Visualization
- Modals and Dialogs
- Navigation Components
- Layout Components

## 🤝 Development Workflow

1. **Start the development server**: `npm run dev`
2. **Make your changes** in the `client/` or `server/` directories
3. **Hot reload** will automatically update the application
4. **Run type checking**: `npm run check`
5. **Build for production**: `npm run build`

## 📝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Run tests and type checking: `npm run check`
5. Commit your changes: `git commit -m 'Add feature'`
6. Push to your branch: `git push origin feature-name`
7. Create a Pull Request

## 🆘 Getting Help

If you encounter any issues:

1. **Check the console** for error messages
2. **Verify all dependencies** are installed: `npm install`
3. **Ensure you're in the correct directory**: `FinTrackAI/`
4. **Check if port 5000 is available**
5. **Try restarting the development server**

## 📄 License

This project is licensed under the MIT License.

---

## 🚀 Quick Start Summary

For the impatient developer:

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm run dev

# 3. Open browser
# Navigate to http://localhost:5000
```
