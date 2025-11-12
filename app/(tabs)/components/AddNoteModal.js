// src/components/AddNoteModal.js
import React, { useState } from "react";
import {
  Modal,
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { createNote, getCurrentUserId } from "../services/note-service";

const AddNoteModal = ({ visible, onClose, onNoteAdded }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const resetForm = () => {
    setTitle("");
    setContent("");
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      setError("Please fill in both title and content");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const userId = await getCurrentUserId();
      console.log("User ID pour création note:", userId);

      const noteData = { title: title.trim(), content: content.trim(), userId };

      const newNote = await createNote(noteData);
      console.log("Note créée avec succès:", newNote);

      if (onNoteAdded) onNoteAdded(newNote);
      handleClose();
    } catch (err) {
      console.error("Erreur création note:", err.response || err);
      setError("Failed to save note. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={handleClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Add New Note</Text>

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Content"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={handleClose} disabled={loading}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave} disabled={loading}>
              {loading ? <ActivityIndicator size="small" color="#fff" /> : <Text style={styles.buttonText}>Save Note</Text>}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalView: { width: "90%", backgroundColor: "white", borderRadius: 10, padding: 20, elevation: 5 },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 16, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 5, padding: 10, marginBottom: 15 },
  contentInput: { height: 150 },
  buttonContainer: { flexDirection: "row", justifyContent: "space-between" },
  button: { borderRadius: 5, padding: 10, minWidth: "45%", alignItems: "center" },
  cancelButton: { backgroundColor: "#ccc" },
  saveButton: { backgroundColor: "#2196F3" },
  buttonText: { color: "white", fontWeight: "bold" },
  errorText: { color: "red", marginBottom: 10, textAlign: "center" },
});

export default AddNoteModal;
