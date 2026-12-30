import { db } from "@/services/firebase";
import {
  addDoc,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { useState } from "react";
import { Pressable, SafeAreaView, Text } from "react-native";

export default function Demo() {
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  //Quản lý thông tin users (Trừ email + pw)
  //Quản lý products
  //Giỏ hàng
  //Lịch sử mua hàng
  //Lịch sử thanh toán

  const [student_id, set_Student_id] = useState("");
  const [data, setData] = useState("");
  async function createStudent() {
    setIsSaving(true);
    setMessage("Đang lưu sinh viên...");

    try {
      const student = await addDoc(collection(db, "students"), {
        name: "Chi",
        age: 19,
        score: 9,
      });
      setMessage(`Đã lưu sinh viên. ID: ${student.id}`);
    } catch (error) {
      console.error("Không lưu được sinh viên:", error);
      setMessage(
        `Không lưu được sinh viên: ${error instanceof Error ? error.message : "Lỗi không xác định"}`,
      );
    } finally {
      setIsSaving(false);
    }
  }
  async function createStudent_C2() {
    const student = await setDoc(doc(db, "students", "1111"), {
      name: "Hà",
      age: 19,
      score: 9,
    });
  }

  async function updateStudent() {
    const student = await updateDoc(doc(db, "students", "1111"), {
      score: 9.5,
    });
  }

  async function deleteStudentField() {
    const student = await updateDoc(doc(db, "students", "1111"), {
      score: deleteField(),
    });
  }

  async function deleteStudent() {
    const student = await deleteDoc(doc(db, "students", "1111"));
  }

  async function readStudent() {
    const st = await getDoc(doc(db, "students", "1111"));
    if (st.exists()) {
      set_Student_id(st.id.toString());
      setData(
        st.data()["name"] + ", " + st.data()["age"] + ", " + st.data()["score"],
      );
    } else {
      console.log("Trống!");
    }
  }

  async function filterStudentByClass() {
    //...
  }

  return (
    <SafeAreaView>
      <Pressable onPress={createStudent} disabled={isSaving}>
        <Text>Thêm sinh viên</Text>
      </Pressable>
      <Text>{message}</Text>

      <Pressable onPress={createStudent_C2}>
        <Text>Thêm sinh viên cách 2</Text>
      </Pressable>

      <Pressable onPress={updateStudent}>
        <Text>Cập nhật</Text>
      </Pressable>

      <Pressable onPress={deleteStudentField}>
        <Text>Xóa field</Text>
      </Pressable>

      <Pressable onPress={deleteStudent}>
        <Text>Xóa student</Text>
      </Pressable>

      <Pressable onPress={readStudent}>
        <Text>Đọc student</Text>
      </Pressable>
      <Text>{student_id}</Text>
      <Text>{data}</Text>
    </SafeAreaView>
  );
}
