import { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function App() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  // Hàm validate
  const validatePhone = () => {
    if (!phone) {
      setError("Không được để trống");
      return false;
    }

    if (!/^[0-9]+$/.test(phone)) {
      setError("Chỉ được nhập số");
      return false;
    }

    if (phone.length !== 10) {
      setError("Số điện thoại phải đủ 10 số");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = () => {
    if (validatePhone()) {
      alert("Đăng nhập thành công!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng nhập</Text>

      <View style={styles.content}>
        <Text style={styles.label}>Nhập số điện thoại</Text>

        <Text style={styles.description}>
          Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập số điện thoại của bạn"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            setError(""); // xóa lỗi khi nhập lại
          }}
        />

        {/* Hiển thị lỗi */}
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: phone ? "#007BFF" : "#ccc" },
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  content: {
    marginTop: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  description: {
    fontSize: 13,
    color: "#666",
    marginBottom: 15,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingVertical: 8,
  },
  error: {
    color: "red",
    marginTop: 5,
    marginBottom: 15,
  },
  button: {
    marginTop: 20,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});