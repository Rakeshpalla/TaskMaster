# AI Personal Workflow Assistant

An intelligent task management application powered by OpenAI's GPT models, featuring natural language processing, AI-driven prioritization, productivity analytics, and comprehensive workflow automation.

## 🚀 Features

### Core AI Features
- **Natural Language Task Creation**: Create tasks using natural language (e.g., "Remind me to send client proposal by Friday 3 PM")
- **AI Prioritization Engine**: Automatically prioritize tasks based on deadlines, context, and importance
- **Daily & Weekly Planning**: AI-generated daily plans with focus tasks and time allocation
- **Smart Task Suggestions**: Context-aware task recommendations
- **Productivity Insights**: AI-powered analysis of your productivity patterns
- **End-of-Day Reflection**: Automated daily reflection and recommendations

### Analytics Dashboard
- **Visual Analytics**: Comprehensive charts using Chart.js
- **Productivity Trends**: Track completion rates and patterns over time
- **Priority Distribution**: Visual breakdown of task priorities
- **Category Analysis**: Insights into task categories and performance
- **Efficiency Metrics**: Radar charts showing performance across different metrics
- **Export Reports**: Generate detailed weekly/monthly reports

### Monetization Layer
- **Subscription Plans**: Free, Pro ($9.99/month), and Enterprise ($29.99/month)
- **Feature Gating**: AI features behind subscription paywall
- **Usage Tracking**: Smart upgrade prompts based on usage patterns
- **Free Trial**: 7-day free trial for Pro features
- **Export Reports**: Premium reporting and analytics

### Technical Features
- **Cloud Sync**: Synchronize tasks across devices
- **Offline Support**: Works without internet connection
- **Responsive Design**: Mobile-first, responsive interface
- **Dark Theme**: Modern dark theme with smooth animations
- **Real-time Updates**: Live updates and notifications

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ and npm 8+
- OpenAI API key
- Modern web browser

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-personal-workflow-assistant.git
   cd ai-personal-workflow-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file
   echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

### Alternative Setup (Static Files)

If you prefer to run without Node.js:

1. **Download all files**
2. **Open `ai-workflow-assistant.html` in your browser**
3. **Enter your OpenAI API key when prompted**

## 🔧 Configuration

### OpenAI API Setup

1. **Get API Key**
   - Visit [OpenAI Platform](https://platform.openai.com/)
   - Create an account and generate an API key
   - Add credits to your account ($5 minimum recommended)

2. **Configure API Key**
   ```javascript
   // Option 1: Environment variable
   OPENAI_API_KEY=sk-your-api-key-here

   // Option 2: Direct configuration
   window.OPENAI_API_KEY = 'sk-your-api-key-here';
   ```

### Feature Configuration

Edit `config.js` to customize features:

```javascript
const CONFIG = {
    // Enable/disable features
    features: {
        aiPrioritization: true,
        naturalLanguageProcessing: true,
        dailyPlanning: true,
        // ... other features
    },
    
    // Customize AI behavior
    ai: {
        defaultModel: 'gpt-3.5-turbo',
        temperature: 0.7,
        maxTokens: 1000
    }
};
```

## 📱 Usage Guide

### Getting Started

1. **Enable AI Features**
   - Click "Enable" in the AI status section
   - Enter your OpenAI API key
   - Start with the 7-day free trial

2. **Create Your First Task**
   - Use natural language: "Schedule dentist appointment next Tuesday"
   - Or use the traditional form for more control

3. **AI Prioritization**
   - Click "AI Prioritize Tasks" to automatically prioritize your tasks
   - Review AI reasoning for each priority decision

### Natural Language Examples

```
"Remind me to call mom this weekend"
"Schedule team meeting for next Friday at 2 PM"
"Buy groceries tomorrow morning - high priority"
"Finish project proposal by end of week"
"Book flight to NYC for next month"
```

### Daily Planning

1. **Generate Daily Plan**
   - Click "Generate Daily Plan" each morning
   - Review AI-suggested focus tasks
   - Follow time allocation recommendations

2. **Weekly Planning**
   - Use "Generate Weekly Plan" for strategic planning
   - Set weekly goals and priorities
   - Track progress throughout the week

### Analytics & Insights

1. **View Dashboard**
   - Monitor completion trends
   - Analyze priority distribution
   - Track productivity metrics

2. **Export Reports**
   - Generate weekly productivity reports
   - Export data in JSON/CSV format
   - Share insights with team/manager

## 💰 Subscription Plans

### Free Plan
- ✅ Basic task management (up to 50 tasks)
- ✅ Local storage
- ✅ Basic analytics
- ❌ AI features
- ❌ Export reports
- ❌ Cloud sync

### Pro Plan ($9.99/month)
- ✅ Unlimited tasks
- ✅ AI prioritization
- ✅ Natural language processing
- ✅ Daily & weekly planning
- ✅ Smart suggestions
- ✅ Productivity insights
- ✅ Export reports
- ✅ Cloud sync

### Enterprise Plan ($29.99/month)
- ✅ All Pro features
- ✅ Team collaboration
- ✅ Advanced analytics
- ✅ Custom integrations
- ✅ Priority support
- ✅ API access

## 🔌 API Integration

### OpenAI API Integration

The app integrates with OpenAI's GPT models for:

- **Task Parsing**: Extract structured data from natural language
- **Prioritization**: Analyze tasks and suggest priorities
- **Planning**: Generate daily and weekly plans
- **Insights**: Analyze productivity patterns
- **Suggestions**: Recommend relevant tasks

### Custom Integrations

Extend the app with custom integrations:

```javascript
// Example: Google Calendar integration
const calendarIntegration = {
    enabled: true,
    clientId: 'your-google-client-id',
    apiKey: 'your-google-api-key'
};
```

## 🎨 Customization

### Themes
- Modify CSS variables in `styles.css`
- Customize color schemes
- Add custom animations

### AI Behavior
- Adjust temperature and token limits
- Customize prompts for different features
- Add custom AI models

### UI Components
- Modify HTML templates
- Customize Chart.js configurations
- Add new dashboard widgets

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Run specific tests:

```bash
npm test -- --grep "AI prioritization"
```

## 📦 Deployment

### Production Build

```bash
npm run build
```

### Static Hosting

Deploy to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Push to `gh-pages` branch

### Environment Variables

Set production environment variables:

```bash
OPENAI_API_KEY=sk-your-production-key
NODE_ENV=production
```

## 🔒 Security

### API Key Security
- Never commit API keys to version control
- Use environment variables
- Rotate keys regularly

### Data Privacy
- All data stored locally by default
- Optional cloud sync with encryption
- No data sent to third parties (except OpenAI)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

### Development Guidelines
- Follow ESLint configuration
- Write comprehensive tests
- Update documentation
- Use conventional commits

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation
- [API Documentation](docs/api.md)
- [Configuration Guide](docs/configuration.md)
- [Troubleshooting](docs/troubleshooting.md)

### Community
- [GitHub Issues](https://github.com/your-username/ai-personal-workflow-assistant/issues)
- [Discord Community](https://discord.gg/your-discord)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/ai-workflow-assistant)

### Professional Support
- Email: support@aiworkflowassistant.com
- Enterprise support available
- Custom development services

## 🗺️ Roadmap

### Upcoming Features
- [ ] Team collaboration features
- [ ] Mobile app (React Native)
- [ ] Voice input/output
- [ ] Calendar integrations
- [ ] Slack/Teams bots
- [ ] Advanced AI models (GPT-4)
- [ ] Custom AI training

### Version History
- **v2.0.0**: AI-powered features, analytics dashboard, monetization
- **v1.0.0**: Basic task management, cloud sync

## 🙏 Acknowledgments

- OpenAI for GPT models
- Chart.js for analytics visualizations
- Tailwind CSS for styling
- Font Awesome for icons
- The open-source community

---

**Built with ❤️ for productivity enthusiasts**

*Transform your workflow with AI-powered task management*