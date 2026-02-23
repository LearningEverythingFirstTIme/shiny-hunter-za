import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, type User } from 'firebase/auth';
import { getFirestore, collection, doc, setDoc, getDocs, updateDoc, deleteDoc, query, where, onSnapshot, orderBy, type DocumentData, type QueryDocumentSnapshot, type CollectionReference } from 'firebase/firestore';
import { writable, type Readable } from 'svelte/store';
import type { Hunt, Shiny } from '$lib/data/pokemon';

// Firebase configuration - replace with your actual config
const firebaseConfig = {
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'your-api-key',
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'your-auth-domain',
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'your-project-id',
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'your-storage-bucket',
	messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'your-sender-id',
	appId: import.meta.env.VITE_FIREBASE_APP_ID || 'your-app-id'
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Auth store
function createAuthStore() {
	const { subscribe, set } = writable<User | null>(null);

	onAuthStateChanged(auth, (user) => {
		set(user);
	});

	return {
		subscribe,
		signInWithGoogle: async () => {
			try {
				const result = await signInWithPopup(auth, googleProvider);
				return result.user;
			} catch (error) {
				console.error('Error signing in:', error);
				throw error;
			}
		},
		signOut: async () => {
			try {
				await signOut(auth);
			} catch (error) {
				console.error('Error signing out:', error);
				throw error;
			}
		}
	};
}

export const user = createAuthStore();

// Firestore helpers
export function getUserHuntsRef(userId: string): CollectionReference {
	return collection(db, 'users', userId, 'hunts');
}

export function getUserShiniesRef(userId: string): CollectionReference {
	return collection(db, 'users', userId, 'shinies');
}

export async function createHunt(userId: string, hunt: Omit<Hunt, 'id' | 'userId'>): Promise<string> {
	const huntsRef = getUserHuntsRef(userId);
	const newHuntRef = doc(huntsRef);
	await setDoc(newHuntRef, {
		...hunt,
		startedAt: hunt.startedAt.toISOString()
	});
	return newHuntRef.id;
}

export async function updateHunt(userId: string, huntId: string, updates: Partial<Hunt>): Promise<void> {
	const huntRef = doc(db, 'users', userId, 'hunts', huntId);
	const updateData: Record<string, unknown> = { ...updates };
	if (updates.startedAt) {
		updateData.startedAt = updates.startedAt.toISOString();
	}
	if (updates.completedAt) {
		updateData.completedAt = updates.completedAt.toISOString();
	}
	await updateDoc(huntRef, updateData);
}

export async function deleteHunt(userId: string, huntId: string): Promise<void> {
	const huntRef = doc(db, 'users', userId, 'hunts', huntId);
	await deleteDoc(huntRef);
}

export async function createShiny(userId: string, shiny: Omit<Shiny, 'id' | 'userId'>): Promise<string> {
	const shiniesRef = getUserShiniesRef(userId);
	const newShinyRef = doc(shiniesRef);
	await setDoc(newShinyRef, {
		...shiny,
		caughtAt: shiny.caughtAt.toISOString()
	});
	return newShinyRef.id;
}

export async function deleteShiny(userId: string, shinyId: string): Promise<void> {
	const shinyRef = doc(db, 'users', userId, 'shinies', shinyId);
	await deleteDoc(shinyRef);
}

// Real-time stores
export function createHuntsStore(userId: string): Readable<Hunt[]> {
	const { subscribe } = writable<Hunt[]>([]);
	
	const huntsRef = query(
		getUserHuntsRef(userId),
		orderBy('startedAt', 'desc')
	);
	
	return {
		subscribe: (callback: (hunts: Hunt[]) => void) => {
			return onSnapshot(huntsRef, (snapshot) => {
				const hunts: Hunt[] = snapshot.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => {
					const data = doc.data();
					return {
						id: doc.id,
						userId,
						pokemonId: data.pokemonId,
						pokemonName: data.pokemonName,
						shinySpriteUrl: data.shinySpriteUrl,
						method: data.method,
						encounters: data.encounters,
						status: data.status,
						startedAt: new Date(data.startedAt),
						completedAt: data.completedAt ? new Date(data.completedAt) : undefined,
						durationMinutes: data.durationMinutes
					} as Hunt;
				});
				callback(hunts);
			});
		}
	};
}

export function createShiniesStore(userId: string): Readable<Shiny[]> {
	const { subscribe } = writable<Shiny[]>([]);
	
	const shiniesRef = query(
		getUserShiniesRef(userId),
		orderBy('caughtAt', 'desc')
	);
	
	return {
		subscribe: (callback: (shinies: Shiny[]) => void) => {
			return onSnapshot(shiniesRef, (snapshot) => {
				const shinies: Shiny[] = snapshot.docs.map((doc: QueryDocumentSnapshot<DocumentData>) => {
					const data = doc.data();
					return {
						id: doc.id,
						userId,
						pokemonId: data.pokemonId,
						pokemonName: data.pokemonName,
						shinySpriteUrl: data.shinySpriteUrl,
						method: data.method,
						encounters: data.encounters,
						caughtAt: new Date(data.caughtAt),
						isAlpha: data.isAlpha,
						huntDurationMinutes: data.huntDurationMinutes
					} as Shiny;
				});
				callback(shinies);
			});
		}
	};
}
