import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

// Conspopular Content (Trending Content)
export const popularContent = [
  {
    id: 1,
    title: "Image Generation",
    badge: "AI",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",

    count: "1000",
  },
  {
    id: 2,
    title: "Advanced Coding",
    badge: "Coding",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",

    count: "2000",
  },
  {
    id: 3,
    title: "AI-Powered ",
    badge: "AI",
    image: "https://images.pexels.com/photos/8439088/pexels-photo-8439088.jpeg",

    count: "1100",
  },
  {
    id: 4,
    title: "Frontend",
    badge: "Coding",
    image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg",

    count: "1500",
  },
  {
    id: 5,
    title: "Backend API ",
    badge: "Coding",
    image: "https://images.pexels.com/photos/4974912/pexels-photo-4974912.jpeg",

    count: "900",
  },
];

// Latest Transactions
export const latestTransactions = [
  {
    id: 1,
    title: "Subscription",
    badge: "John Doe",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    count: "1400",
  },
  {
    id: 2,
    title: "One-Time Purchase",
    badge: "Jane Smith",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    count: "1500",
  },
  {
    id: 3,
    title: "Plan Upgrade",
    badge: "Michael Johnson",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
    count: "1600",
  },
  {
    id: 4,
    title: "Premium Upgrade",
    badge: "Emily Johnson",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    count: "1600",
  },
  {
    id: 5,
    title: " Collaboration ",
    badge: "David Kim",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
    count: "1350",
  },
];

const CardList = ({ title }) => {
  const list =
    title === "Popular Content" ? popularContent : latestTransactions;
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map((item) => (
          <Card key={item.id} className={"flex-row  items-center gap-4 p-4 hover:bg-secondary transition-colors"}>
            <div className="w-2 h-2 rounded-sm relative overflow-hidden ">
                <Image height={80} width={80} src={item.image} alt={item.title}  className="object-cover"/>
                {/* <img src={item.image} alt={item.title}  /> */}
            </div>
            <CardContent className="p-0 text-sm font-medium">
                <CardTitle> {item.title} </CardTitle>
                <Badge variant="secondary">{item.badge}</Badge>
            </CardContent>
            <CardFooter>{item.count/1000}K</CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CardList;
