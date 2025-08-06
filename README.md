# Client Management App

A clean, mobile-first React application for managing prospective clients and sending targeted email introductions.

## Features

- **Add New Contact**: Complete form for entering client details including business name, contact info, industry, and offers
- **Send Targeted Intro**: Industry-specific email templates that auto-populate with client information
- **Search for Client**: Advanced search and filtering functionality
- **Follow-up Reminders**: Set reminders for follow-up emails with Google Calendar integration
- **Modern UI**: Clean, mobile-optimized interface with thin sans-serif typography

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom Inter font
- **Database**: Supabase (PostgreSQL)
- **Email**: Gmail API integration (to be implemented)
- **Calendar**: Google Calendar API integration (to be implemented)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Supabase Setup

1. Create a new Supabase project
2. Create the following table in your Supabase database:

```sql
CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  position TEXT,
  email TEXT NOT NULL,
  website TEXT,
  phone TEXT,
  location TEXT,
  industry TEXT NOT NULL,
  my_offer TEXT NOT NULL,
  notes TEXT,
  reminder_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (optional)
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
```

### 4. Start Development Server

```bash
npm start
```

The app will be available at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── AddContact.tsx      # Add new client form
│   ├── SendIntro.tsx       # Send targeted emails
│   └── SearchClients.tsx   # Search and filter clients
├── data/
│   └── emailTemplates.ts   # Industry-specific email templates
├── lib/
│   └── supabase.ts         # Supabase client configuration
├── types.ts                # TypeScript type definitions
├── App.tsx                 # Main app component
├── index.tsx               # React entry point
└── index.css               # Global styles and Tailwind
```

## Email Integration

The app includes pre-written email templates for different industries:

- **Automotive**: Vehicle photography and marketing
- **Rental**: Property photography and virtual tours
- **School**: Educational institution photography
- **Small Shop**: Business photography for small businesses
- **Art**: Artistic work documentation
- **Other**: Generic business photography

Templates automatically populate with client information (name, business name, etc.).

## Follow-up Reminders

The app supports setting follow-up reminders with options for:
- 1 week
- 2 weeks
- 1 month
- 3 months

These reminders can be integrated with Google Calendar for automated follow-up scheduling.

## Customization

### Adding New Industries

1. Update the `Industry` type in `src/types.ts`
2. Add the industry to the dropdown in `src/components/AddContact.tsx`
3. Create a new email template in `src/data/emailTemplates.ts`

### Adding New Offers

1. Update the `Offer` type in `src/types.ts`
2. Add the offer to the dropdown in `src/components/AddContact.tsx`

### Styling

The app uses Tailwind CSS with custom components defined in `src/index.css`. The design emphasizes:
- Thin, clean typography using Inter font
- Mobile-first responsive design
- Subtle shadows and borders
- Consistent spacing and color scheme

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy Options

1. **Vercel**: Connect your GitHub repository for automatic deployments
2. **Netlify**: Drag and drop the `build` folder
3. **Render**: Connect your repository for automatic deployments
4. **Custom Domain**: Configure your domain with the hosting provider

## Future Enhancements

- [ ] Gmail API integration for sending emails
- [ ] Google Calendar API integration for reminders
- [ ] Email tracking and analytics
- [ ] Bulk email sending
- [ ] Client status tracking (prospect, contacted, converted, etc.)
- [ ] Export functionality (CSV, PDF)
- [ ] Advanced reporting and analytics
- [ ] Multi-user support with authentication

## License

MIT License - feel free to use this code for your own projects. 