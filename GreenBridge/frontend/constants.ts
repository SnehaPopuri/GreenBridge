import { Category, Product, Review, Order } from './types';

export const CATEGORIES: Category[] = [
  { name: "Leafy Greens", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAY069G9O-m66aw4Tt2kHBeyAZG3d_NH_A2BO8_ssFZDPwfJeAPxE4SV25Hj3rDC7ypgSyYAfW6HKQ5x3C_SRxGzkcg1NHZZSmUkl_3-lWJyletHKO-jYwe3NEw2SHr7nEekpMkz2P0djb3ug4fEKYSjy7iwgbVxvSed5B3LSroKWn3FtnFkOLaEFDjaLgbubUKyxG1OXSZ-qMvAsR0JnT1ZohJuGth_ZingiTPZHIF2SWrEEWNBiAC2YGQX95hpS8lgGkvyKqt-jE" },
  { name: "Root Veg", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJCTQudO4KW59rqCRRr5OlQAqb76SpU4EEqso394HIYH0g51vxbv3F5CbCv77dveOKYdN_rWCehBeBUHjk1tSF8F6U2ZLrDCczml7fyI0fu5O5xwEDm1K12lmHjHwbiviZ9VK1zFrDi0CoPM87re_irAyEl3hDNQIyYtwL4jjuRlyFfUiNHS8uMuZtIiyaKN0pcam3iedbORCrtLHgAi-4-z3p02PbJQF-dPXC3-FwQtHoi96mr-5lDo_OrNRIBaanb8RF3hl4sss" },
  { name: "Seasonal Fruit", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDNDLZGKUesk0ZGQ6ODmi856do9jbl04Tm8PrzMOBKMC8fBHJuiKvzpkyk8yAxXwb5PniP4iZi5dGDOGRW9EGmi6WhPBlO4kTCoBnes-M-FcxWgvwIkRgcc46oQP1cE2Fw_Ap9aJKAediwbvCpkPS7M8wFz7I_hLGcWfzjIjyBN1aRUqvw0Fq-dY2IUJ9VKt65wRaTx0vmA1-CYoaRoMH7HwD82c5932W0OYuKQnW3EhQ-N4PfJUoidAjeOO3hxFr0ZbFiIr518JJI" },
  { name: "Organic Dairy", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBnfvvYOqg87UFXYcQ9b_qYyTkmmse66LRYnKoauZgCJSB6h3keqpfL8Yi0nAcvusJwUS_j2Fpx2glNkM8lrK_g7T7gzbz-KkdcSrmzNnACeqpix091ZnZcwvus_nc4D96ksZ_FacYt2cPDajZyo4CXTNaRciV0HDKXaOfZYBKq8UHmRz34135-uiXxp9kEMs4AEyPQp8ft7vswcApZTDgi-tK1AP9aMC5HJSGuCvP8wcy-iDUFd2j3cccF7XtP9T4qGIPeXs5LwQ" },
  { name: "Fresh Herbs", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxwqmszEpV2TXkWihR98VdkY8sdPFKl7gNbvUsB7luDBk44xj403tn9D6KWE0UWaEghtS1ThRFmK68u5SBaSHPqPGzR6-a5Bj_83HeCcFYdPbdO0bdEVWtp2Y78OX1HHzE954OzMlDe6SUNeLy4sH4PBSkyP8MgvZscquSfou5cQyQSs0iZVOdndsbcSJCaEV-Rfaw9f-6S-UhVfEGx_PQhfjsT1aFh5-w2usZMgx3FHF3VmXGw2fe35PufYHj70RQzqUY4LvJBAA" },
  { name: "View All", image: "", isViewAll: true }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Organic Red Tomatoes",
    farmName: "Miller Family Farm",
    price: 2.50,
    unit: "lb",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZjqh_PtgvV0pX6qYZfiyX4C1zsU4DEas2dTF6DqFQyYX1KoLbvxG8DjGgNnPJoZRw2O6LyhKhNDeyqiXtIJU4PZBhWKBrzkWPJ960kp7eetOWv-1yOujm69WH_IT9s_twyAjIEhiRjYWsScwBNcR8bIXXJisTnu2e8ybKMMD6TmAqLW0ix6kG2DHrPpE7tgM_u1hkl9UgebdPyFIsTo1x3-4rtICTk5kWkwVEaCUs0mVzbphm9nA2fB-nZcF8rPS5pcWiR1aEX2g",
    category: "Vegetables",
    isOrganic: true
  },
  {
    id: 2,
    name: "Fresh Broccoli",
    farmName: "Green Valley Co-op",
    price: 1.80,
    unit: "lb",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCP-YaqDSHDUuYbHV6oNs1Mhp7SizRYuPQmOTbUeJ4fuLhKH4cRNvAVsCI1gexwjJqeTKCvQTqARpUroNEZfy1g_vyoqhHq5GGN9v8Ny_GjZrF7HUaj7T8zYoxlXCl462ts7rc3YoLw4qLzw05djmiXoyPmVSpm8Ba_L8pcscjWBlp9OFbLuK90HKQ-ZaJA3uO6RZnNPMBzzxnbDTQTUHyjsUlT4HgTcgeHOgigqH2XBVspZ-U0pS0GGqdPpdXJAlSSP8k2r_4kD08",
    category: "Vegetables"
  },
  {
    id: 3,
    name: "Sweet Corn",
    farmName: "Sunny Acres",
    price: 0.50,
    unit: "ea",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6bpbuALmQS4T79vFd8QG9T61bvYyezgGFnIZrQufyXjnkS9O8sWQeZxP3V9606C7E48SnIt4vqFwe3bEupWEpkm8ISzZDf0aLY7d0aQXY_v-SgkTtcF9en1TRkhMeNYHDd0-bjwtY-lXxC2pAI6oosI7vMn26FhNveLQ61mBpReKFS9kaANy5Sy_z79VrQ4xtTE6_C9dIH-IhLVcHb7DxEAMaruAEN-tARPGHPMV-IYFP8axHkuEaS3aIdcCJVnqo9Ta2_bRJcFI",
    category: "Vegetables",
    isSale: true
  },
  {
    id: 4,
    name: "Sweet Strawberries",
    farmName: "Berry Good Farms",
    price: 4.00,
    unit: "box",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB69KdiahFbRa4yFlDu2vDYF2_SY1AJJNNjS-wUOrblIwtCNtBg6XGROslXuHTg--N6HflKM2WX7Hn7PrTL6shYHqdedLmL2QA9CnNqI7LLA_fqjyIqAHIsXpVFoDzBSUoGt41osw7s4LKZQJm7D3nBLPm_jRCpceSvoXzy32YvqItXsQ_FiHJh4Dc-4A6lrQl52vrazLdF7RSwNZzb7wCqNcglT_SY_YkM5qyzqCf97ex4PUU9nPZTd8pGuZ6sEQ5x8H92-i2-HMI",
    category: "Fruit"
  },
  {
    id: 5,
    name: "Red Bell Peppers",
    farmName: "Sunny Side Farm",
    price: 2.50,
    unit: "lb",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVfojRxdUUYgGoN7p3nBE5eUa1sSdM74kS_vBEU0-SbNu48zm3dP7E0P7C5dcJyfaoT0YQ-gAwG4KMWTD8ioz_u1CT4lj21SxCQBQKTH69grsMAn9jBH7FQeHrlTxXzHIld0TTWzi0zJweNF_t8UfPWehN2a3_yzql5hRriyMlsrQTWzGeygkHquwIyfOrkV-ncd1j-BNpqFxTCf2vHzeMTQJzi5yTihTbq-z8GSi2b-QmCeAyjGLk6gVs1Dy582GPU2TJpvqrVGo",
    category: "Vegetables",
    isOrganic: true
  },
  {
    id: 6,
    name: "Fresh Organic Granny Smith Apples",
    farmName: "Sunny Side Orchards",
    price: 4.50,
    unit: "kg",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsg7H4wDoV7Q_M9y8Qic8ZueLM2PJwAohX3Kh_vNdtD3YtHawbMNymRh3WvvDXAdUDm6pDvp8yapTChtpnJ-3SVvMvS7czmaplvI8cnjK8fT6IXxBoaoUkRzrVxdi6ac9tprtWkolngJVtk168QWeGo7TkaLJ8D63A0W6mu3AlvWhaUuJqDMInG4GxR2BdB2xFw9u5XMbhxektp7qjVYnPi9CsmwQX2t2s56pY9-YXXKrg5eDjtYQYeLzIMxoyHvZdcMUJGLk-SNs",
    category: "Fruit",
    isOrganic: true,
    rating: 4.8,
    reviewsCount: 124,
    description: "Crisp, tart, and juicy. These organic Granny Smith apples are perfect for snacking, baking pies, or adding a crunch to your salads."
  },
  {
    id: 7,
    name: "Organic Broccoli",
    farmName: "Green Valley",
    price: 3.20,
    unit: "head",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWz8Kk1mczl1oOI6a__k8ZadpLgv0HE4BHDzN-AcCWTIs4mXOITuyMsh5MnqPYDEDXBko9C6eepQ_bY1p98yMzXcxW77R_Wd2FEfWY2KtV73M4GD8h4g7K914ILVgoah9HVWWVsqHzNWMzTCamRA1e198x0KoV8n0FWD6PVO5HHAR25obSnf3c8-dmvEkf0P_ytX9dNX2wrT5qdQTGHZy738tO_ZHMyYCftF6pXu_2Ww4wVWqrKeoFndzReXOWAlbvXFSbQcButCc",
    category: "Vegetables",
    isLocal: true
  },
  {
    id: 8,
    name: "Fresh Carrots",
    farmName: "Happy Acres",
    price: 1.50,
    unit: "bunch",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdJFQ3Vll3mUhxu5gYk8tXux81RJOif3RrHuap1AcqthHxN1hIJKkgSnUbZy_-5eT7SD9pHwfXBKBB_Vyv0LGIVK2qEiwPxscQexZXL7FykX68NtjEttWjx-o9hS_i4iAe0nXJiZdljBv7M_ny8HS22hk8xPwEaJx5aWMYE8UaCrhO5Q6NuJC5Dldxa9EGgVs063g9sGeeP086F7C1aDb7XQ7TgeIy1JEP0cvym3twXtDhGwux4j_-Kt4qb416s8AX0ldOy1cmy3k",
    category: "Vegetables",
    tags: ["Best Value"]
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Sarah Jenkins",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXaaKpUfuuKGccPBbFuJxCfOlP9tZMOzWDy5AwDITsbFK1IxwZe-N84_DfC6jmnrJr7MplW1AJtXPCFSoHFWg-3Y314H6piqYx2-DWr_4K-YaDOX9Xz3YhfNYozwC94kIZF-7qV-il5Xf5JgIIwLXmoag9W8gn2iDOFddh0L-JiNETCLDEwkAYrnAprsOwcTnV_6H0VzcN-CSQPmvPFtQi-7RDc9KPYq2sT1h564dopet305dFnClyWvsE3kO5yu3OrWEaPXkLwxE",
    rating: 5,
    date: "2 days ago",
    title: "Best apples I've had all year",
    content: "Absolutely delicious! They arrived in perfect condition, not a single bruise. The tartness is exactly what I was looking for to make my grandmother's apple pie recipe."
  },
  {
    id: 2,
    author: "Mike T.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBWouCPDJ5tltozZx78km5qYlBF0FzNced_i5cUvcgoWxBrWJKJPw15VEP1bOm568xMVWj4NSKgnRcHERYhYMeeOjJQ3nnDpUoX2mQ-TdYG3fOTxrfDKmBuGwYKgv12v9_GMdITEUbA_9P1uFpSsbCnV0S5gGFZNRRIo_NM9X02DPZ5tzNUS9EGQ-QOkW4VLFWgsEGGR2wqagYItkfGzMT0Q4ACMg9hJ2xq1hRgPRLnVPc_fTJiZaVNgiLRLSYQrgeLDgRSDZetkY",
    rating: 5,
    date: "1 week ago",
    title: "Great value for organic",
    content: "Very crisp. Good price for organic produce compared to my local supermarket. Delivery was fast too."
  }
];

export const DASHBOARD_ORDERS: Order[] = [
  { id: "#ORD-0034", customerName: "Alex L.", customerInitials: "AL", customerColor: "bg-blue-100 text-blue-600", date: "Oct 24", status: "Pending", total: 45.00 },
  { id: "#ORD-0033", customerName: "Sarah J.", customerInitials: "SJ", customerColor: "bg-purple-100 text-purple-600", date: "Oct 24", status: "Completed", total: 120.50 },
  { id: "#ORD-0032", customerName: "Mike K.", customerInitials: "MK", customerColor: "bg-pink-100 text-pink-600", date: "Oct 23", status: "Completed", total: 34.00 },
  { id: "#ORD-0031", customerName: "Guest", customerInitials: "Guest", customerColor: "bg-slate-100 text-slate-600", date: "Oct 23", status: "Completed", total: 65.20 }
];

export const CHART_DATA = [
    { name: 'Week 1', value: 20 },
    { name: 'Week 1.5', value: 100 },
    { name: 'Week 2', value: 160 },
    { name: 'Week 2.5', value: 120 },
    { name: 'Week 3', value: 180 },
    { name: 'Week 3.5', value: 240 },
    { name: 'Week 4', value: 220 },
];