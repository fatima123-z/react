import StudentCard from "@/components/StudentCard";
import { ScrollView, View } from "react-native";

export default function HomeScreen() {
const data = [
  {
    id: "1",
    name: "Amelia",
    role: "Marketing Manager",
    desc: "Building brand awareness 📈",
    img: "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=400&h=400&fit=crop",
    button: "Follow",
    btnStep: 2,
  },
  {
    id: "2",
    name: "William",
    role: "Cloud Engineer",
    desc: "Deploying scalable cloud infrastructure ☁️",
    img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=400&h=400&fit=crop",
    button: "Connect",
    btnStep: 3,
  },
  {
    id: "3",
    name: "Olivia",
    role: "UI Designer",
    desc: "Designing beautiful and intuitive interfaces 🎨",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=400&fit=crop",
    button: "Connect",
    btnStep: 4,
  },
  {
    id: "4",
    name: "Isabella",
    role: "Mobile Developer",
    desc: "Creating seamless mobile experiences 📱",
    img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=400&h=400&fit=crop",
    button: "Follow",
    btnStep: 1,
  },
];


  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#36363629" }}>
      <View
        style={{
          height:1000,
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          marginTop: 15,
          marginBottom:15,
          padding: 15,
          gap: 12,
        }}
      >
        {data.map((item) => (
          <View key={item.id} style={{ width: "47%" }}>
            <StudentCard {...item} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}