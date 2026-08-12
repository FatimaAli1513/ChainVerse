export type Story = {
  id: string;
  title: string;
  emoji: string;
  readTime: string;
  category: string;
  preview: string;
  paragraphs: string[];
};

export const STORIES: Story[] = [
  {
    id: '1',
    title: 'How Binance Was Born',
    emoji: '🚀',
    readTime: '3 min read',
    category: 'Origin',
    preview: 'The incredible journey of how CZ built the world\'s largest crypto exchange in just 180 days.',
    paragraphs: [
      'In 2017, a man named Changpeng Zhao, known as CZ, had a big dream. He wanted to build a crypto exchange that anyone in the world could use easily. He had worked at other exchanges before, but he believed he could do better.',
      'CZ raised $15 million through an ICO (Initial Coin Offering) by selling a token called BNB. Many people believed in his vision and supported him. With this money, he started building Binance.',
      'In just 180 days, Binance became the largest cryptocurrency exchange in the world by trading volume. This was a record that shocked everyone in the industry. People loved how fast, simple, and reliable the platform was.',
      'The secret to Binance\'s success was simple: listen to users, build fast, and never stop improving. CZ often said, "If you don\'t know what to do, just focus on the user." This philosophy made Binance what it is today.',
    ],
  },
  {
    id: '2',
    title: 'What is BNB Token?',
    emoji: '💰',
    readTime: '2 min read',
    category: 'Education',
    preview: 'Learn about the BNB token — from a simple discount coin to one of the top cryptocurrencies.',
    paragraphs: [
      'BNB started as a simple token on the Ethereum blockchain in 2017. It was created to give Binance users a discount on trading fees. If you paid fees with BNB, you saved money. That was its only purpose at first.',
      'Over time, BNB grew into something much bigger. Binance built its own blockchain called BNB Chain (formerly Binance Smart Chain). Now BNB is the native currency of this entire blockchain ecosystem.',
      'Today, BNB is used for many things: paying transaction fees, staking, participating in token sales on Binance Launchpad, paying for goods and services, and much more. It is one of the top 5 cryptocurrencies by market cap.',
      'Every few months, Binance "burns" a portion of BNB tokens, which means they are permanently destroyed. This reduces the total supply and can increase the value of remaining tokens. It is a way of giving back to the community.',
    ],
  },
  {
    id: '3',
    title: 'Crypto Trading for Beginners',
    emoji: '📊',
    readTime: '4 min read',
    category: 'Guide',
    preview: 'A simple guide to understanding how crypto trading works on Binance.',
    paragraphs: [
      'Crypto trading means buying and selling digital currencies to make a profit. It is similar to stock trading, but it happens 24 hours a day, 7 days a week. There is no closing bell in crypto!',
      'On Binance, you can trade in different ways. Spot trading is the simplest — you buy a coin at one price and sell it at a higher price. It is like buying apples cheap and selling them when the price goes up.',
      'There are also advanced options like futures trading, where you can bet on whether a price will go up or down. But beginners should start with spot trading first. It is safer and easier to understand.',
      'The most important rule in trading is: never invest more than you can afford to lose. The crypto market can be very volatile — prices can go up 50% in a day, but they can also drop 50%. Always do your own research before trading.',
      'Binance offers a feature called "Binance Academy" where you can learn everything about crypto for free. It is one of the best educational resources in the crypto world. Start there before you start trading.',
    ],
  },
  {
    id: '4',
    title: 'The Story of Blockchain',
    emoji: '⛓️',
    readTime: '3 min read',
    category: 'Education',
    preview: 'How blockchain technology works and why it matters for the future.',
    paragraphs: [
      'Imagine a notebook that everyone in the world can see, but no one can erase or change what is written in it. That is basically what a blockchain is — a digital notebook that keeps records forever.',
      'Every time someone sends crypto, that transaction is written in a "block." When the block is full, it is connected to the previous block, forming a "chain." That is why it is called blockchain!',
      'What makes blockchain special is that no single person or company controls it. It is maintained by thousands of computers around the world. This means no one can cheat or manipulate the records.',
      'Binance uses blockchain technology at its core. The BNB Chain processes millions of transactions every day, allowing people to send money, trade tokens, and use decentralized applications (dApps) quickly and cheaply.',
    ],
  },
  {
    id: '5',
    title: 'How to Stay Safe in Crypto',
    emoji: '🔒',
    readTime: '3 min read',
    category: 'Safety',
    preview: 'Essential tips to protect your crypto and avoid scams.',
    paragraphs: [
      'The crypto world is exciting, but it also has risks. Scammers are everywhere, trying to steal your money. The good news is that staying safe is not difficult if you follow some simple rules.',
      'Rule number one: Never share your password or seed phrase with anyone. Not even with someone who claims to be from Binance support. Real support will never ask for your password.',
      'Rule number two: Always enable Two-Factor Authentication (2FA) on your Binance account. This adds an extra layer of security. Even if someone gets your password, they cannot log in without your 2FA code.',
      'Rule number three: Be careful of "too good to be true" offers. If someone promises to double your crypto or guarantees huge profits, it is almost certainly a scam. In crypto, there are no guaranteed returns.',
      'Binance has a security feature called SAFU (Secure Asset Fund for Users). It is an emergency fund that protects users in extreme cases. This shows that Binance takes your security seriously.',
    ],
  },
  {
    id: '6',
    title: 'What is Binance Launchpad?',
    emoji: '🎯',
    readTime: '2 min read',
    category: 'Features',
    preview: 'Discover how Binance helps new crypto projects launch and how you can participate.',
    paragraphs: [
      'Binance Launchpad is a platform where new crypto projects can raise money and get noticed. Think of it like a launchpad for rockets — it helps new tokens blast off into the crypto world.',
      'For users, Launchpad is exciting because you can buy new tokens before they are available on the open market. Sometimes these tokens increase in value quickly after launch, giving early buyers a nice profit.',
      'To participate, you usually need to hold BNB tokens. The more BNB you hold, the more new tokens you can buy. This is one of the reasons many people choose to hold BNB.',
      'Binance carefully selects which projects get listed on Launchpad. They review the team, the technology, and the business plan. This does not guarantee success, but it adds a layer of trust for investors.',
    ],
  },
];
