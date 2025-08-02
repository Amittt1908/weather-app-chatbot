# Weather Agent Chat App

A beautiful, mobile-first weather chat application built with Expo and React Native. Chat with an AI weather assistant to get real-time weather information for any city worldwide.

## 🌟 Features

- **Real-time Chat Interface**: Smooth messaging with streaming API responses
- **Weather Agent Integration**: AI-powered weather assistant with comprehensive forecasts
- **Beautiful UI/UX**: Modern design with smooth animations and micro-interactions
- **Mobile-First**: Optimized for mobile devices with responsive design
- **Tab Navigation**: Easy access to chat, weather, profile, and settings
- **Message History**: Persistent chat history with timestamps
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Typing Indicators**: Real-time typing animations during AI responses

## 🛠️ Tech Stack

- **Framework**: Expo (React Native)
- **Navigation**: Expo Router with tabs
- **Styling**: React Native StyleSheet with custom design system
- **Icons**: Lucide React Native
- **Gradients**: Expo Linear Gradient
- **TypeScript**: Full type safety

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or later)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-chat-app
```

2. Install dependencies:
```bash
npm install
```

3. Update your college roll number:
   - Open `app/(tabs)/index.tsx`
   - Replace `YOUR_COLLEGE_ROLL_NUMBER` with your actual college roll number on line 24

4. Start the development server:
```bash
npm run dev
```

## 📱 Usage

### Chat Interface
- Type weather questions in the input field
- Send messages by tapping the send button or pressing Enter
- View conversation history with timestamps
- Clear chat history using the trash icon in the header

### Weather Queries Examples
- "What's the weather in London?"
- "Will it rain tomorrow in Delhi?"
- "Weather forecast for next week in New York"
- "Current temperature in Tokyo"

### Profile Management
- Update personal information including name, roll number, and email
- Set default location for weather queries
- Manage account preferences

### Settings
- Toggle notifications, location services, and other preferences
- Export chat data
- Clear all app data
- Access help and privacy information

## 🔧 Configuration

### API Configuration

The app uses the Mastra weather agent API. The configuration is in `services/WeatherService.ts`:

```typescript
private static readonly API_URL = 'https://brief-thousands-sunset-9fcb1c78-485f-4967-ac04-2759a8fa1462.mastra.cloud/api/agents/weatherAgent/stream';
```

### Thread ID

Each user session uses their college roll number as the thread ID for maintaining conversation context.

## 🏗️ Architecture

### Components Structure
```
components/
├── MessageBubble.tsx    # Individual message display
└── TypingIndicator.tsx  # Animated typing indicator

services/
└── WeatherService.ts    # API integration and streaming

app/
├── _layout.tsx          # Root layout
└── (tabs)/
    ├── _layout.tsx      # Tab navigation
    ├── index.tsx        # Chat screen
    ├── weather.tsx      # Weather overview
    ├── profile.tsx      # User profile
    └── settings.tsx     # App settings
```

### State Management
- Local component state using React hooks
- Message history maintained in chat screen state
- Profile data stored in component state (can be extended with persistent storage)

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563EB)
- **Secondary**: Teal (#14B8A6)
- **Accent**: Purple (#6366F1)
- **Success**: Green (#059669)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#DC2626)

### Typography
- **Headings**: 700-800 font weight, 120% line height
- **Body**: 400-600 font weight, 150% line height
- **Consistent spacing**: 8px base unit

### Animations
- Smooth message animations
- Typing indicator with animated dots
- Button hover states and transitions
- Auto-scroll to latest messages

## 🔒 Security & Privacy

- No sensitive data stored locally
- API calls use secure HTTPS endpoints
- User data is handled according to privacy best practices
- Thread isolation using unique college roll numbers

## 🚧 Known Limitations

- Weather data is fetched through the AI agent (response time may vary)
- Profile data is stored in component state (not persistent across app restarts)
- Limited to text-based weather queries
- No offline functionality

## 🔮 Future Enhancements

- **Persistent Storage**: Local storage for chat history and profile data
- **Voice Input**: Voice-to-text for weather queries
- **Weather Maps**: Interactive weather maps and radar
- **Push Notifications**: Weather alerts and severe weather warnings
- **Location-based Weather**: Automatic weather for current location
- **Weather Widgets**: Home screen widgets for quick weather access
- **Dark Mode**: Complete dark theme implementation
- **Offline Mode**: Basic functionality when offline

## 📞 Support

For technical support or feature requests, please contact the development team or refer to the in-app help section.

## 📄 License

This project is for educational purposes as part of the Frontend Engineer assignment.