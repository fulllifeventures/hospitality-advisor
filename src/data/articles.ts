export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  featuredImage?: string;
}

export const articles: Article[] = [
  {
    slug: "sevenrooms-vs-opentable-vs-resy-2026",
    title: "SevenRooms vs OpenTable vs Resy: Choosing the Right Reservation Platform",
    excerpt:
      "OpenTable has the network. Resy has flat-rate pricing. SevenRooms owns your guest data. Here's how to choose the right reservation platform for your restaurant in 2026.",
    content: `CUSTOM_PAGE`,
    category: "Restaurant Technology",
    publishedAt: "2026-01-18",
    readTime: "12 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  },
  {
    slug: "7shifts-vs-hotschedules-restaurant-scheduling-2026",
    title: "7shifts vs HotSchedules: The Best Restaurant Scheduling Software for 2026",
    excerpt:
      "Labor is your biggest controllable cost. 7shifts offers simplicity and transparent pricing. HotSchedules powers enterprise operations. Here's how to decide.",
    content: `CUSTOM_PAGE`,
    category: "Restaurant Technology",
    publishedAt: "2026-01-18",
    readTime: "10 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&q=80",
  },
  {
    slug: "day-party-revolution-brooklyn-rooftop-nightlife",
    title: "The Day Party Revolution: How Brooklyn's Rooftop Scene Is Reshaping Nightlife",
    excerpt:
      "From Williamsburg rooftops to Chicago's house music institutions, day parties are redefining nightlife. Here's what's driving the shift and what it means for operators.",
    content: `CUSTOM_PAGE`,
    category: "Industry Trends",
    publishedAt: "2026-01-18",
    readTime: "9 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
  },
  {
    slug: "daylight-shift-hospitality-revenue-2026",
    title: "The Daylight Shift: How Day Parties Are Rewriting Hospitality Revenue",
    excerpt:
      "Coffee clubbing events are up 478% YOY. Traditional nightclubs are closing at record rates. The hospitality operators capturing this moment are building new revenue streams that nightlife never offered.",
    content: `CUSTOM_PAGE`,
    category: "Industry Trends",
    publishedAt: "2026-01-17",
    readTime: "12 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1472653431158-6364773b2a56?w=800&q=80",
  },
  {
    slug: "brewery-third-space-community-hub",
    title: "Building the Third Space: How Breweries Are Becoming Community Hubs",
    excerpt:
      "85% of trivia participants return weekly. Breweries with food programs see 2x customer spend. The taprooms thriving in 2026 aren't just selling beer—they're building community.",
    content: `CUSTOM_PAGE`,
    category: "Brewery Strategy",
    publishedAt: "2026-01-17",
    readTime: "10 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1555658636-6e4a36218be7?w=800&q=80",
  },
  {
    slug: "eatertainment-games-revenue-strategy",
    title: "The Eatertainment Playbook: Why Games Are Hospitality's Highest-Margin Revenue Stream",
    excerpt:
      "Amusement generates 80% profit margins. Dave & Buster's saw 19% sales growth. Here's why competitive socializing is the fastest-growing segment in hospitality.",
    content: `CUSTOM_PAGE`,
    category: "Revenue Strategy",
    publishedAt: "2026-01-17",
    readTime: "11 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=800&q=80",
  },
  {
    slug: "food-festival-business-model-2026",
    title: "Food Festivals Are Big Business: The Revenue Model Behind Taco Fests and Seafood Celebrations",
    excerpt:
      "The Charleston Wine+Food Festival contributed $18.6M to the local economy. Here's how to build a multi-million dollar food festival with tickets, tokens, sponsors, and local restaurant partnerships.",
    content: `CUSTOM_PAGE`,
    category: "Events Strategy",
    publishedAt: "2026-01-17",
    readTime: "13 min read",
    author: "Hospitality Advisor",
    featuredImage: "/tacos-tequila-fest-quiero-mas-tacos.webp",
  },
  {
    slug: "hotel-ai-pricing-automation-2026",
    title: "The AI Revenue Revolution: How Automated Pricing Intelligence Is Transforming Hotels",
    excerpt:
      "52% of independent hotels now use AI pricing. Platforms like Diamo.ai deliver 35% revenue increases. Here's how the technology works and why 2026 is the year pricing moves from reporting to prediction.",
    content: `CUSTOM_PAGE`,
    category: "Hotel Technology",
    publishedAt: "2026-01-17",
    readTime: "11 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800&q=80",
  },
  {
    slug: "ottimate-vs-craftable-restaurant-back-office-2026",
    title: "Ottimate vs Craftable: Choosing the Right Restaurant Back-Office Platform",
    excerpt:
      "Two platforms dominating restaurant back-office automation: Ottimate for AP and invoice processing, Craftable for inventory and food costing. Here's how to decide which fits your operation.",
    content: `CUSTOM_PAGE`,
    category: "Restaurant Technology",
    publishedAt: "2026-01-17",
    readTime: "10 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },
  {
    slug: "cleo-pay-1099-contractor-compliance-2026",
    title: "Cleo Pay: The All-in-One Platform for 1099 Contractor Payments and Compliance",
    excerpt:
      "Stop chasing W-9s and worrying about 1099 filing. Cleo Pay automates contractor onboarding, secure payments, and year-end compliance—saving hospitality operators 15+ hours weekly.",
    content: `CUSTOM_PAGE`,
    category: "Restaurant Technology",
    publishedAt: "2026-01-17",
    readTime: "8 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  },
  {
    slug: "hotel-budgeting-best-practices-2024",
    title: "Hotel Budgeting Best Practices for 2024",
    excerpt:
      "Learn the essential budgeting strategies that successful hoteliers use to maximize profitability and manage costs effectively in today's competitive market.",
    content: `
## Understanding Hotel Budgeting Fundamentals

Hotel budgeting is the cornerstone of financial success in the hospitality industry. A well-crafted budget serves as your roadmap for the year ahead, helping you anticipate challenges and capitalize on opportunities.

### Key Components of a Hotel Budget

**1. Revenue Projections**

Start with realistic revenue projections based on historical data, market trends, and competitive analysis. Consider:

- Room revenue by segment (transient, group, contract)
- Food and beverage revenue
- Ancillary revenue streams (spa, parking, events)
- Seasonal fluctuations and local events

**2. Operating Expenses**

Break down your operating expenses into controllable and non-controllable categories:

- Labor costs (typically 30-35% of revenue)
- Utilities and energy
- Marketing and distribution costs
- Maintenance and repairs
- Supplies and amenities

**3. Capital Expenditure Planning**

Plan for property improvements and equipment upgrades:

- Preventive maintenance schedules
- Guest room renovations
- Technology upgrades
- Energy efficiency investments

### Best Practices for 2024

**Embrace Data-Driven Decision Making**

Use your property management system (PMS) and revenue management tools to gather insights. Historical booking patterns, guest preferences, and market data should inform every budget line item.

**Build Flexibility Into Your Budget**

Create scenarios for best-case, expected, and worst-case outcomes. This allows you to pivot quickly when market conditions change.

**Focus on RevPAR Growth**

Rather than just occupancy, prioritize Revenue Per Available Room (RevPAR) as your key metric. A balanced approach to rate and occupancy optimization typically yields better results.

**Invest in Staff Development**

Budget for training and development. Well-trained staff deliver better guest experiences, leading to higher satisfaction scores and repeat business.

### Common Budgeting Mistakes to Avoid

1. **Over-optimistic revenue projections** - Base forecasts on realistic market conditions
2. **Underestimating labor costs** - Account for wage increases and scheduling inefficiencies
3. **Ignoring maintenance reserves** - Deferred maintenance costs more in the long run
4. **Cutting marketing during downturns** - Maintain visibility to capture recovery demand

### Conclusion

Successful hotel budgeting requires a balance of historical analysis, market awareness, and strategic thinking. By following these best practices, you'll be better positioned to achieve your financial goals while delivering exceptional guest experiences.
    `,
    category: "Budgeting",
    publishedAt: "2024-01-15",
    readTime: "8 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    slug: "revenue-management-strategies-maximize-profit",
    title: "Revenue Management Strategies to Maximize Profit",
    excerpt:
      "Discover advanced revenue management techniques that help hotels and restaurants optimize pricing, increase occupancy, and boost overall profitability.",
    content: `
## The Art and Science of Revenue Management

Revenue management is no longer optional in hospitality—it's essential for survival. This guide explores proven strategies to optimize your revenue across all channels and segments.

### Understanding Dynamic Pricing

Dynamic pricing adjusts rates based on demand, competition, and market conditions. Implement these principles:

**1. Demand Forecasting**

- Analyze historical booking patterns
- Monitor competitor pricing
- Track local events and seasonality
- Consider lead time and booking pace

**2. Segmentation Strategy**

Not all guests are equal. Segment your market to optimize revenue:

- Business travelers (less price-sensitive, shorter booking windows)
- Leisure guests (more price-sensitive, longer booking windows)
- Group bookings (volume discounts vs. guaranteed revenue)
- OTA vs. direct bookings (commission costs vs. visibility)

### Channel Management Excellence

**Optimize Your Distribution Mix**

- Maintain rate parity across channels
- Prioritize direct bookings through loyalty programs
- Use OTAs strategically for visibility
- Monitor and minimize OTA commission costs

**The Billboard Effect**

Use OTA presence to drive direct bookings. Many guests discover hotels on OTAs but book directly—make sure your direct booking experience is seamless.

### Ancillary Revenue Opportunities

**Food & Beverage**

- Implement revenue management for restaurants
- Optimize banquet and event pricing
- Create attractive packages and bundles

**Other Revenue Streams**

- Spa and wellness services
- Parking and transportation
- Room upgrades and early check-in
- Local experiences and partnerships

### Technology and Tools

Invest in technology that enables better revenue decisions:

- Revenue Management Systems (RMS)
- Business Intelligence platforms
- Channel managers
- Rate shopping tools

### Measuring Success

Track these key performance indicators:

- **RevPAR** - Revenue Per Available Room
- **ADR** - Average Daily Rate
- **Occupancy Rate**
- **GOPPAR** - Gross Operating Profit Per Available Room
- **TRevPAR** - Total Revenue Per Available Room

### Conclusion

Effective revenue management combines data analysis, market knowledge, and strategic thinking. By implementing these strategies, you can significantly improve your property's financial performance while maintaining guest satisfaction.
    `,
    category: "Revenue Management",
    publishedAt: "2024-01-10",
    readTime: "10 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
  },
  {
    slug: "restaurant-financial-management-guide",
    title: "Complete Guide to Restaurant Financial Management",
    excerpt:
      "Master the fundamentals of restaurant finances, from food cost control to labor management, and build a more profitable food service operation.",
    content: `
## Building a Financially Sound Restaurant

Restaurant financial management requires attention to detail and a solid understanding of industry-specific metrics. This comprehensive guide covers everything you need to know.

### Understanding Your Numbers

**Prime Cost Control**

Prime cost (food + labor) should typically be 60-65% of revenue. Monitor these closely:

- **Food Cost**: Target 28-32% of food revenue
- **Labor Cost**: Target 25-35% of total revenue
- **Combined**: Keep under 65% for healthy margins

### Food Cost Management

**Inventory Best Practices**

- Conduct weekly inventory counts
- Use FIFO (First In, First Out) rotation
- Track waste and spoilage
- Negotiate with multiple suppliers

**Menu Engineering**

Analyze your menu using the Boston Matrix:

- **Stars**: High popularity, high profit - promote these
- **Puzzles**: Low popularity, high profit - need marketing
- **Plowhorses**: High popularity, low profit - consider price increases
- **Dogs**: Low popularity, low profit - consider removing

**Portion Control**

- Use standardized recipes
- Train staff on proper portioning
- Invest in portion control tools
- Regular audits and spot checks

### Labor Cost Optimization

**Scheduling Efficiency**

- Use historical sales data to forecast staffing needs
- Implement flexible scheduling
- Cross-train employees
- Monitor overtime closely

**Productivity Metrics**

- Sales per labor hour
- Covers per server
- Kitchen efficiency ratios
- Table turn times

### Cash Flow Management

**Weekly Cash Flow Monitoring**

- Track daily sales vs. projections
- Monitor accounts payable aging
- Maintain cash reserves (3-6 months operating expenses)
- Plan for seasonal fluctuations

**Payment Processing**

- Negotiate competitive credit card processing rates
- Consider cash discount programs
- Minimize chargebacks through proper procedures

### Financial Reporting

Generate and review these reports regularly:

**Daily**
- Sales by daypart and category
- Labor cost as percentage of sales
- Comps and voids

**Weekly**
- Food cost percentage
- Inventory turnover
- Week-over-week comparisons

**Monthly**
- P&L statement
- Balance sheet review
- Budget variance analysis

### Technology Investment

Modern restaurant management requires the right tools:

- Point of Sale (POS) systems with robust reporting
- Inventory management software
- Scheduling and labor management platforms
- Accounting software integration

### Conclusion

Financial success in restaurants comes from mastering the details. By implementing these practices and monitoring your key metrics, you can build a profitable operation that delivers great food while maintaining healthy margins.
    `,
    category: "Financial Management",
    publishedAt: "2024-01-05",
    readTime: "12 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
  },
  {
    slug: "hospitality-accounting-essentials",
    title: "Hospitality Accounting Essentials Every Manager Should Know",
    excerpt:
      "Understanding hospitality accounting is crucial for making informed business decisions. Learn the key concepts and practices that drive financial success.",
    content: `
## Mastering Hospitality Accounting

Hospitality accounting has unique characteristics that set it apart from other industries. This guide covers the essential concepts every hospitality professional should understand.

### The Uniform System of Accounts

The hospitality industry uses standardized accounting systems:

**USALI (Uniform System of Accounts for the Lodging Industry)**

- Provides consistent departmental reporting
- Enables benchmarking across properties
- Separates operated and undistributed departments

**Key Operated Departments**
- Rooms
- Food & Beverage
- Other Operated Departments (spa, parking, etc.)

**Undistributed Operating Expenses**
- Administrative & General
- Sales & Marketing
- Property Operations & Maintenance
- Utilities

### Revenue Recognition in Hospitality

**Room Revenue**

- Recognize revenue when the guest stays
- Handle cancellations and no-shows appropriately
- Account for package breakdowns

**F&B Revenue**

- Point of sale timing
- Banquet and catering deposits
- Gift card liability

### Key Financial Statements

**Statement of Operations**

The hospitality P&L focuses on departmental profitability:

1. Departmental Revenue
2. Departmental Expenses
3. Departmental Profit
4. Undistributed Expenses
5. Gross Operating Profit (GOP)
6. Fixed Charges
7. Net Operating Income (NOI)

**Daily Revenue Report**

Track daily performance with:
- Occupied rooms and occupancy %
- ADR and RevPAR
- Food and beverage covers
- Departmental revenue breakdown

### Cost Allocation

**Direct vs. Indirect Costs**

- Direct costs are easily traced to departments
- Indirect costs require allocation methods
- Use consistent allocation bases

**Fixed vs. Variable Costs**

Understanding cost behavior helps with:
- Break-even analysis
- Pricing decisions
- Budgeting and forecasting

### Internal Controls

**Cash Handling**

- Separation of duties
- Daily deposits
- Register reconciliation
- Surprise audits

**Inventory Controls**

- Receiving procedures
- Storage security
- Regular counts
- Variance investigation

### Performance Metrics

**Profitability Ratios**
- GOP percentage
- NOI percentage
- Departmental profit margins

**Efficiency Ratios**
- Labor cost percentage
- Food cost percentage
- Energy cost per occupied room

**Investment Metrics**
- Return on Investment (ROI)
- Return on Assets (ROA)
- Payback period for capital projects

### Conclusion

Strong accounting practices provide the foundation for sound business decisions. By understanding these hospitality-specific concepts, you can better analyze performance, control costs, and drive profitability.
    `,
    category: "Accounting",
    publishedAt: "2024-01-01",
    readTime: "9 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  },
  {
    slug: "cash-flow-management-hospitality-business",
    title: "Cash Flow Management for Your Hospitality Business",
    excerpt:
      "Cash flow is the lifeblood of any hospitality business. Learn proven strategies to manage cash effectively and ensure your business thrives.",
    content: `
## Mastering Cash Flow in Hospitality

Cash flow management can make or break a hospitality business. Even profitable operations can fail without proper cash management. Here's how to stay on top of your cash position.

### Understanding Cash Flow Cycles

**The Hospitality Cash Flow Challenge**

Hospitality businesses face unique cash flow challenges:
- Seasonal demand fluctuations
- High fixed costs (rent, utilities, insurance)
- Labor-intensive operations
- Inventory requirements
- Capital-intensive nature

**Cash Flow Components**

1. **Operating Cash Flow** - Day-to-day business activities
2. **Investing Cash Flow** - Equipment and property investments
3. **Financing Cash Flow** - Loans, equity, and debt payments

### Building a Cash Flow Forecast

**Short-Term Forecasting (13 weeks)**

Create a rolling 13-week cash forecast:
- Week-by-week projections
- Include all cash inflows and outflows
- Update weekly with actual results
- Identify potential shortfalls early

**Key Inputs**
- Historical sales patterns
- Seasonal adjustments
- Known events and bookings
- Scheduled payments and obligations

### Accelerating Cash Inflows

**Payment Collection**

- Require deposits for groups and events
- Implement advance purchase rates
- Process credit cards efficiently
- Collect receivables promptly

**Revenue Optimization**

- Focus on ancillary revenue
- Upsell and cross-sell effectively
- Implement loyalty programs
- Maximize direct bookings

### Managing Cash Outflows

**Expense Timing**

- Negotiate favorable payment terms
- Time large purchases strategically
- Use credit lines for seasonal needs
- Prioritize essential payments

**Cost Control**

- Monitor variable expenses closely
- Renegotiate contracts regularly
- Implement energy efficiency measures
- Control labor costs through smart scheduling

### Cash Reserve Strategies

**Building Reserves**

Maintain cash reserves equal to:
- 3-6 months of operating expenses
- Seasonal low-period coverage
- Emergency fund for unexpected issues

**Where to Keep Reserves**

- High-yield savings accounts
- Money market accounts
- Short-term CDs
- Easily accessible but earning interest

### Working Capital Management

**Inventory Optimization**

- Balance stock levels with demand
- Implement just-in-time ordering where possible
- Monitor slow-moving items
- Negotiate consignment arrangements

**Accounts Receivable**

- Credit check new accounts
- Set clear payment terms
- Follow up on overdue accounts
- Consider factoring for large receivables

### Emergency Cash Strategies

**When Cash is Tight**

1. Accelerate receivables collection
2. Negotiate extended payment terms
3. Reduce non-essential spending
4. Access credit facilities
5. Consider sale-leaseback options

### Conclusion

Proactive cash flow management ensures your hospitality business can weather challenges and capitalize on opportunities. By implementing these strategies, you'll build financial resilience and position your business for long-term success.
    `,
    category: "Cash Flow",
    publishedAt: "2023-12-28",
    readTime: "11 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  },
  {
    slug: "financial-kpis-hotel-restaurant-managers",
    title: "Essential Financial KPIs for Hotel and Restaurant Managers",
    excerpt:
      "Track the right metrics to drive performance. This guide covers the most important financial KPIs every hospitality manager should monitor.",
    content: `
## KPIs That Drive Hospitality Success

Key Performance Indicators (KPIs) help managers focus on what matters most. This guide covers the essential financial metrics for hotels and restaurants.

### Hotel KPIs

**Revenue Metrics**

**RevPAR (Revenue Per Available Room)**
- Formula: Room Revenue ÷ Available Rooms
- Or: ADR × Occupancy Rate
- The gold standard for hotel performance

**ADR (Average Daily Rate)**
- Formula: Room Revenue ÷ Rooms Sold
- Measures pricing power
- Track by segment and channel

**Occupancy Rate**
- Formula: Rooms Sold ÷ Available Rooms
- Basic demand indicator
- Consider in context with ADR

**TRevPAR (Total Revenue Per Available Room)**
- Includes all revenue sources
- Better indicator of total performance
- Captures ancillary revenue success

**Profitability Metrics**

**GOPPAR (Gross Operating Profit Per Available Room)**
- Formula: GOP ÷ Available Rooms
- Measures operational efficiency
- More meaningful than RevPAR alone

**Flow-Through**
- Percentage of incremental revenue reaching GOP
- Target: 50-60% for additional revenue
- Indicates cost control effectiveness

### Restaurant KPIs

**Sales Metrics**

**Average Check**
- Formula: Total Revenue ÷ Number of Covers
- Track by meal period
- Indicates upselling success

**Covers Per Labor Hour**
- Measures service efficiency
- Compare across shifts and servers
- Benchmark against similar concepts

**Table Turn Rate**
- Formula: Covers ÷ Number of Seats
- Critical for high-demand periods
- Balance with guest experience

**Cost Metrics**

**Food Cost Percentage**
- Formula: Food Cost ÷ Food Revenue
- Target: 28-32% typically
- Monitor weekly

**Pour Cost**
- Formula: Beverage Cost ÷ Beverage Revenue
- Target: 18-24% depending on concept
- Watch for shrinkage

**Labor Cost Percentage**
- Formula: Labor Cost ÷ Total Revenue
- Target: 25-35% depending on service level
- Include all labor-related expenses

**Prime Cost**
- Formula: Food Cost + Labor Cost
- Target: Under 65% of revenue
- The most important restaurant metric

### Universal Hospitality KPIs

**Profitability Ratios**

**Gross Profit Margin**
- Revenue minus direct costs
- Indicates pricing and cost control

**Net Operating Income (NOI)**
- GOP minus fixed charges
- The bottom line for operations

**EBITDA Margin**
- Earnings before interest, taxes, depreciation, amortization
- Useful for comparing properties

**Efficiency Metrics**

**Revenue Per Employee**
- Measures workforce productivity
- Compare within your segment

**Cost Per Occupied Room**
- Tracks operational efficiency
- Break down by department

**Energy Cost Per Occupied Room**
- Important for sustainability
- Benchmark against industry standards

### Setting KPI Targets

**Benchmarking Sources**
- STR reports for hotels
- Restaurant industry associations
- Management company data
- Competitive set analysis

**Target Setting Process**
1. Establish baseline performance
2. Research industry benchmarks
3. Set realistic improvement targets
4. Create action plans to achieve goals
5. Monitor and adjust regularly

### Conclusion

Effective KPI management requires focusing on the right metrics for your operation. By monitoring these essential indicators and taking action based on the insights they provide, you can drive continuous improvement in your hospitality business.
    `,
    category: "Financial Analysis",
    publishedAt: "2023-12-20",
    readTime: "10 min read",
    author: "Hospitality Advisor",
    featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getRecentArticles(count: number = 3): Article[] {
  return [...articles]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, count);
}
