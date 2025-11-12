import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Platform } from "react-native";
import { deleteNote } from "../services/note-service";
import EditNoteModal from "./EditNoteModal";

const NoteItem = ({ note, onNoteDeleted, onNoteUpdated }) => {
  const [deleting, setDeleting] = useState(false);
  const [editing, setEditing] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const handleDelete = () => {
    // Use native Alert on mobile; on web Alert.alert callbacks are unreliable, use window.confirm
    const confirmAndDelete = async () => {
      try {
        setDeleting(true);
        const id = note.$id || note.id;
        await deleteNote(id);
        if (onNoteDeleted) onNoteDeleted(id);
      } catch (err) {
        console.error("Error deleting note:", err);
        const message = err?.message || (err?.response && JSON.stringify(err.response)) || "Failed to delete note. Please try again.";
        Alert.alert("Error", message);
      } finally {
        setDeleting(false);
      }
    };

    if (Platform.OS === "web") {
      const ok = window.confirm("Are you sure you want to delete this note?");
      if (ok) confirmAndDelete();
    } else {
      Alert.alert(
        "Delete Note",
        "Are you sure you want to delete this note?",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Delete", style: "destructive", onPress: confirmAndDelete },
        ],
        { cancelable: true }
      );
    }
  };

  const handleEdit = () => {
    setEditing(true);
  };

  const handleEditClose = () => {
    setEditing(false);
  };

  const handleNoteUpdated = (updatedNote) => {
    if (onNoteUpdated) onNoteUpdated(updatedNote);
    setEditing(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.content}
        activeOpacity={0.8}
        onPress={handleEdit}
      >
        <Text style={styles.title}>{note.title}</Text>  {/* Note: utilisez note.title si flat, ou note.data.title */}
        <Text style={styles.date}>
          Last updated: {formatDate(note.$updatedAt)}
        </Text>
        <Text style={styles.noteContent} numberOfLines={3}>
          {note.content}
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={handleEdit}
          disabled={deleting || editing}
        >
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={handleDelete}
          disabled={deleting}
        >
          {deleting ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.deleteText}>Delete</Text>
          )}
        </TouchableOpacity>
      </View>

      <EditNoteModal
        visible={editing}
        onClose={handleEditClose}
        onNoteUpdated={handleNoteUpdated}
        note={note}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#333",
  },
  date: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },
  noteContent: {
    fontSize: 14,
    color: "#444",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
  },
  editButton: {
    marginRight: 16,
  },
  editText: {
    color: "#2196F3",
    fontWeight: "500",
  },
  deleteButton: {
    backgroundColor: "#e53935",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "500",
  },
});

export default NoteItem;