export type ResourceType = "blog" | "case-study" | "research" | "guide";

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content?: string;
  type?: ResourceType; // Optional for backward compatibility
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "5 Tips for Managing School Fees in Nigeria",
    excerpt:
      "Learn practical strategies to manage school fees effectively and ensure your child's education continues uninterrupted.",
    date: "January 15, 2024",
    readTime: "5 min read",
    category: "Financial Planning",
    type: "blog",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
    content: `
Paying school fees is one of the biggest financial challenges Nigerian parents face each term. With rising costs and unpredictable income, it's easy to feel overwhelmed. Here are five practical tips to help you manage school fees more effectively and keep your child in school.

## 1. Start Planning Early

Don't wait until the week before school resumes to think about fees. Create a savings plan at least one term ahead. Set aside a small amount weekly or monthly—even ₦5,000 or ₦10,000 adds up. Open a dedicated savings account or use a savings app to keep school fees separate from your daily expenses.

## 2. Communicate With Your School

Many schools offer flexible payment plans if you ask. Reach out to the school bursar or admin office early to discuss options. Some schools allow termly payments split into two or three instalments. Others may offer discounts for early full payment. You'll never know what's possible until you ask.

## 3. Explore Education Financing Options

If paying upfront is difficult, consider education financing solutions like Edike. We pay your child's school fees directly, and you repay in comfortable instalments that fit your income. This way, your child stays in school while you manage your cash flow without stress.

## 4. Cut Non-Essential Expenses

Take a close look at your spending. Identify areas where you can trim—subscriptions you rarely use, eating out, or impulse purchases. Redirect that money toward school fees. Even small cuts can make a significant difference over a few months.

## 5. Involve Your Child (Age-Appropriately)

Helping your child understand that education has value can motivate them to take school seriously. For older children, age-appropriate conversations about budgeting can build financial literacy. When they see you planning and sacrificing, they learn that education matters.

---

With the right strategies and support, school fees don't have to stand in the way of your child's education. At Edike, we're here to help Nigerian families keep their children in school—one term at a time.
    `,
  },
  {
    id: 2,
    title: "Understanding Education Financing: A Parent's Guide",
    excerpt:
      "Everything you need to know about education financing options available to Nigerian parents and how to choose the right one.",
    date: "January 10, 2024",
    readTime: "7 min read",
    category: "Education",
    type: "guide",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
    content: `
Education is one of the best investments you can make in your child's future. But when school fees come due and funds are tight, many parents face difficult choices. Education financing exists to bridge that gap. This guide explains what it is, how it works, and how to choose the right option for your family.

## What is Education Financing?

Education financing is a service that helps parents pay school fees when they can't afford to pay the full amount upfront. A provider pays the school on your behalf, and you repay over time—usually in instalments aligned with your income (monthly, bimonthly, or per term).

## Common Education Financing Options

**School fee loans:** Traditional banks and some fintech companies offer loans specifically for school fees. You borrow a set amount, and the provider pays the school directly.

**Buy-now-pay-later for education:** Similar to retail BNPL, you get your child's fees paid now and repay in scheduled instalments. Edike works this way—we pay the school, you repay us comfortably.

**Savings clubs and cooperatives:** Some communities run rotating savings or cooperative schemes where members contribute and take turns receiving lump sums for fees.

## What to Look For When Choosing

**Transparency:** Clear terms, no hidden fees, and upfront information about total cost and repayment schedule.

**Flexibility:** Repayment plans that match your income cycle (e.g., monthly after salary).

**Direct payment to school:** Ensure the provider pays the school directly so you're not handling cash.

**Trust and reputation:** Choose a licensed provider with good reviews and a track record of serving families like yours.

## Why Edike Exists

We built Edike because we believe every child deserves uninterrupted education. Our process is simple: sign up, add your child's school, upload the invoice, and we pay the school. You repay us in manageable instalments. No child should miss school because of fees.

---

Understanding your options is the first step. With the right education financing partner, you can give your child the education they deserve without breaking the bank.
    `,
  },
  {
    id: 3,
    title: "How Edike is Transforming Education Access in Africa",
    excerpt:
      "Discover how Edike is making quality education accessible to thousands of African families through innovative financing solutions.",
    date: "January 5, 2024",
    readTime: "6 min read",
    category: "Company News",
    type: "blog",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop",
    content: `
At Edike, we're on a mission: to ensure no child in Africa misses school because their parents can't pay fees when they're due. Here's how we're turning that vision into reality.

## The Problem We're Solving

In Nigeria and across Africa, millions of children are pulled out of school each year when fees can't be paid on time. Parents often have the means to pay over time—they just don't have a lump sum when the term starts. Traditional banks rarely serve this segment, and informal options come with high risk and unclear terms.

## Our Approach

We built Edike to fill that gap. We pay school fees directly to the school on behalf of parents, and parents repay us in instalments that fit their income. The process is digital, transparent, and designed for African families.

**For parents:** A simple app, quick approval, and flexible repayment. No hidden fees, no confusion.

**For schools:** Timely, full payment. Fewer dropouts, happier families, and better enrolment stability.

**For children:** Uninterrupted education. They stay in class, focus on learning, and build the future they deserve.

## The Impact So Far

We've helped thousands of families keep their children in school. We've paid over ₦500 million in school fees across hundreds of partner schools. Every repayment tells us we're on the right path—and every child in class is proof that accessible financing changes lives.

## Partnering for Scale

We work with schools, financial institutions, and organisations like the Edike Foundation to expand reach. Through partnerships and technology, we're making education financing a standard option for African families—not a last resort.

---

Education shouldn't wait. At Edike, we're making sure it doesn't have to. Join us in keeping every child in school.
    `,
  },
  {
    id: 4,
    title: "Budgeting for Your Child's Education: A Complete Guide",
    excerpt:
      "Practical budgeting tips and strategies to help you plan and save for your child's educational expenses throughout their academic journey.",
    date: "December 28, 2023",
    readTime: "8 min read",
    category: "Financial Planning",
    type: "guide",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    title: "The Importance of Continuous Education for Children",
    excerpt:
      "Why uninterrupted education matters for your child's development and how Edike helps ensure continuity even during financial challenges.",
    date: "December 20, 2023",
    readTime: "5 min read",
    category: "Education",
    type: "research",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Success Stories: How Edike Helped These Families",
    excerpt:
      "Read inspiring stories from parents who used Edike to keep their children in school and achieve their educational goals.",
    date: "December 15, 2023",
    readTime: "6 min read",
    category: "Success Stories",
    type: "case-study",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
  },
];

export const getBlogPost = (id: number): BlogPost | undefined =>
  blogPosts.find((post) => post.id === id);
