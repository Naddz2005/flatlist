import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const data = [
    {
      id: "1",
      title: "Bước 1 Xác định nhu cầu khách hàng",
      content: "Vũ Văn Hoàng sắp đến hạn lúc 01/08/2020 9:00",
      time: "20/08/2020, 06:00",
      type: "check",
    },
    {
      id: "2",
      title: "Bạn có khách hàng mới!",
      content: "Chúc mừng bạn, bạn có khách hàng mới. Hãy mau chóng liên lạc ngay.",
      time: "20/08/2020, 06:00",
      type: "people",
    },
    {
      id: "3",
      title: "Khách hàng được chia sẻ bị trùng",
      content: "Rất tiếc, khách hàng được chia sẻ đã tồn tại trên hệ thống.",
      time: "20/08/2020, 06:00",
      type: "people",
    },
    {
      id: "4",
      title: "Khách hàng được thêm bị trùng",
      content: "Rất tiếc, khách hàng được thêm đã tồn tại trên hệ thống.",
      time: "20/08/2020, 06:00",
      type: "people",
    },
    {
      id: "5",
      title: "Công việc sắp đến hạn trong hôm nay",
      content: "Bạn có 17 công việc sắp đến hạn trong hôm nay.",
      time: "20/08/2020, 06:00",
      type: "check",
    },
    {
      id: "6",
      title: "Công việc đã quá hạn",
      content: "Bạn có 17 công việc bị quá hạn. Hãy kiểm tra và lên kế hoạch hoàn thành công việc.",
      time: "20/08/2020, 06:00",
      type: "check",
    },
  ];

  const renderItem = ({ item, index }: any) => (
    <View
      style={[
        styles.card,
        { backgroundColor: index % 2 === 0 ? "#e6edf5" : "#ffffff" },
      ]}
    >
      <View style={styles.icon}>
        {item.type === "check" ? (
          <Ionicons name="checkmark" size={20} color="white" />
        ) : (
          <Ionicons name="people" size={20} color="white" />
        )}
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.content}>{item.content}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Thông báo</Text>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />

      {/* Thanh tab dưới */}
      <View style={styles.bottomTab}>
        <Ionicons name="home-outline" size={24} color="gray" />
        <Ionicons name="paper-plane-outline" size={24} color="gray" />
        <View style={styles.plusButton}>
          <Ionicons name="add" size={28} color="white" />
        </View>
        <Ionicons name="notifications" size={24} color="#3b5bdb" />
        <Ionicons name="person-outline" size={24} color="gray" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    paddingTop: 50,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    padding: 15,
    alignItems: "flex-start",
  },
  icon: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "#3b5bdb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  title: {
    fontWeight: "bold",
    fontSize: 15,
  },
  content: {
    marginTop: 4,
    color: "#555",
    fontSize: 13,
  },
  time: {
    marginTop: 4,
    fontSize: 12,
    color: "gray",
  },
  bottomTab: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    backgroundColor: "white",
  },
  plusButton: {
    backgroundColor: "#3b5bdb",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -20,
  },
});