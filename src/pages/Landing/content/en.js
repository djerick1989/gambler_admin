// Public home page texts in English. Keep in sync with content/es.js (see the notes there about
// what this page may promise).

const en = {
    nav: { login: 'Sign in', signup: 'Create free account' },
    hero: {
        kicker: 'Community and tools to quit gambling',
        title: 'Quitting gambling is easier when you are not doing it alone',
        subtitle: 'Ludopata brings together people who want to stop gambling and their families. Get your debts in order, set your commitments, prepare for the hard moments and talk with people who understand what you are going through.',
        cta: 'Create free account',
        secondary: 'I already have an account',
        notes: ['Free to start', 'No card needed', 'You take part with a nickname']
    },
    mock: {
        days: 'Days without gambling',
        daysValue: '23',
        debt: 'Debt paid',
        debtValue: '38%',
        commitment: 'My commitment',
        commitmentText: 'I deleted the betting apps and asked my sister to help me with money.',
        post: 'Three weeks today. Thanks to everyone who answered me on Saturday.',
        postAuthor: 'maria_r',
        sample: 'Illustrative example'
    },
    features: {
        title: 'What you will find in Ludopata',
        items: [
            { icon: 'users', title: 'A community that understands', text: 'Share how you are doing, read people who have been through the same and ask for encouragement when you need it.' },
            { icon: 'wallet', title: 'Your debts, in clear numbers', text: 'Record what you owe and every payment. Watching the debt go down helps you stop trying to win it back.' },
            { icon: 'target', title: 'Commitments and relapses', text: 'Write down why you want to quit, set your commitments and, if you relapse, record it to understand what happened.' },
            { icon: 'lightbulb', title: 'Strategies that work', text: 'Ideas from the community for risky moments: payday, a big game, bad news.' },
            { icon: 'message', title: 'An assistant at any hour', text: 'A virtual assistant to talk to when the urge to gamble shows up, day or night.' },
            { icon: 'heart', title: 'Support from our team', text: 'With Premium you can ask a person from our team to join the conversation and support you.' }
        ]
    },
    steps: {
        title: 'How to start',
        items: [
            { title: 'Create your account', text: 'All you need is your email and a nickname. It is free.' },
            { title: 'Write your first commitment', text: 'Why you want to quit and what you will do when the urge comes.' },
            { title: 'Say hello to the community', text: 'A simple "hi" is enough. Someone will answer.' }
        ]
    },
    plans: {
        title: 'Start free. Move to Premium whenever you want',
        free: {
            name: 'Free',
            price: '$0',
            items: ['Community: up to 10 posts', 'Debt and payment tracking', '1 commitment and 1 relapse record', 'View community strategies', '1 conversation with the assistant']
        },
        premium: {
            name: 'Premium',
            price: '$5',
            per: 'a month',
            note: 'Or $4 a month if you choose the annual plan ($48 a year).',
            items: ['Everything in Free, without limits', 'Support from a person on our team', 'Create and share strategies', 'All self-assessments', 'Unlimited conversations with the assistant']
        },
        // Live Stripe prices. If they change there, change them here too.
        periods: [
            { name: 'Monthly', price: '$5', detail: 'a month' },
            { name: 'Quarterly', price: '$14', detail: '$4.67 a month' },
            { name: 'Semiannual', price: '$27', detail: '$4.50 a month' },
            { name: 'Annual', price: '$48', detail: '$4 a month' }
        ],
        fine: 'Your first subscription includes 7 extra days. It renews automatically and you can cancel anytime from the app; you keep Premium until the end of the period you paid for.',
        cta: 'Create free account'
    },
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'Is Ludopata a treatment?', a: 'No. It is a community and a set of self-help tools. It does not replace care from health professionals; if you need it, we encourage you to seek it as well.' },
            { q: 'Will other people know who I am?', a: 'In the community you appear with your nickname. Your debts, relapses, commitments and self-assessments are visible only to you.' },
            { q: 'Can I join if the person who gambles is someone in my family?', a: 'Yes. Ludopata is also for family and friends who want to understand what is happening and how to support.' },
            { q: 'How much does it cost?', a: 'You can use Ludopata for free. Premium costs $5 a month, or less if you choose a longer plan. You do not need a card to create your account.' },
            { q: 'Can I cancel Premium?', a: 'Yes, anytime, from the app itself. You will not be charged again and you keep Premium until the period you paid for ends.' },
            { q: 'What do you do with my data?', a: 'We use it only to provide the service. We do not sell it or share it with betting companies, advertisers or financial institutions.' }
        ]
    },
    closing: {
        title: 'The first step can be today',
        text: 'Create your account, write your first commitment and say hello. You do not need to have everything figured out to start.',
        cta: 'Create free account'
    },
    // Side panel of the sign-in and sign-up pages.
    auth: {
        login: {
            title: 'Good to see you again',
            text: 'Your commitments, your debts and the community are right where you left them.'
        },
        signup: {
            title: 'How you start',
            steps: [
                { title: 'Create your account', text: 'Your email, a nickname and a password.' },
                { title: 'Confirm your email', text: 'We send you a code to verify it.' },
                { title: 'Write your first commitment', text: 'And say hello to the community whenever you want.' }
            ],
            nickname: 'Nickname',
            nicknameHint: 'This is how people will see you in the community.'
        }
    },
    safety: 'Ludopata does not handle emergencies. If you are in danger or thinking about harming yourself, call your country\'s emergency services.',
    footer: { terms: 'Terms', privacy: 'Privacy', refunds: 'Refunds', rights: 'Ludopata, LLC' }
};

export default en;
