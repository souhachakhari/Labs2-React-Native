import { Query } from "appwrite";
import { listDocuments } from "./database-service";
import client from "./appwrite-config";
import { Databases, ID, Account } from "appwrite";
import { APPWRITE_DATABASE_ID, APPWRITE_COLLECTION_ID } from "@env";

const databases = new Databases(client);
const account = new Account(client);

export const getCurrentUserId = async () => {
  try {
    const user = await account.get();
    return user.$id;
  } catch (error) {
    // No authenticated user or other error — return null so caller can handle anonymous case
    console.warn("getCurrentUserId: no authenticated user or error", error);
    return null;
  }
};

export const getNotes = async (userId = null) => {
  try {
    const queries = [];
    if (userId) {
      queries.push(Query.equal("userId", userId));
    }
    queries.push(Query.orderDesc("createdAt"));
    const notes = await listDocuments(queries);
    return notes;
  } catch (error) {
    console.error("Error getting notes:", error);
    throw error;
  }
};

export const createNote = async (data) => {
  try {
    const noteData = {
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const response = await databases.createDocument(
      APPWRITE_DATABASE_ID,
      APPWRITE_COLLECTION_ID,
      ID.unique(),
      noteData
    );
    return response;
  } catch (error) {
    console.error("Error creating note:", error);
    throw error;
  }
};

export const deleteNote = async (noteId) => {
  try {
    if (!noteId) {
      throw new Error("deleteNote: invalid noteId provided");
    }
    console.log("deleteNote: deleting noteId=", noteId);
    const resp = await databases.deleteDocument(
      APPWRITE_DATABASE_ID,
      APPWRITE_COLLECTION_ID,
      noteId
    );
    console.log("deleteNote: response=", resp);
    return resp;
  } catch (error) {
    // Log deeper error shapes returned by the Appwrite SDK
    console.error("Error deleting note:", error);
    try {
      console.error("Error details:", error?.response || error?.message || JSON.stringify(error));
    } catch (e) {
      // ignore
    }
    throw error;
  }
};

export const updateNote = async (noteId, data) => {
  try {
    const noteData = {
      ...data,
      updatedAt: new Date().toISOString(),
    };
    const response = await databases.updateDocument(
      APPWRITE_DATABASE_ID,
      APPWRITE_COLLECTION_ID,
      noteId,
      noteData
    );
    return response;
  } catch (error) {
    console.error("Error updating note:", error);
    throw error;
  }
};