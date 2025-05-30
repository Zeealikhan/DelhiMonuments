import { 
  users, monuments, sources, photos, photoVerifications,
  type User, type InsertUser, type Monument, type InsertMonument,
  type Source, type InsertSource, type Photo, type InsertPhoto,
  type PhotoVerification, type InsertPhotoVerification,
  type MonumentWithSources, type PhotoWithUser
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Monument methods
  getMonuments(filters?: {
    search?: string;
    region?: string;
    era?: string;
    category?: string;
    hasPhotos?: boolean;
  }): Promise<Monument[]>;
  getMonument(id: number): Promise<MonumentWithSources | undefined>;
  createMonument(monument: InsertMonument): Promise<Monument>;
  updateMonument(id: number, monument: Partial<InsertMonument>): Promise<Monument | undefined>;
  deleteMonument(id: number): Promise<boolean>;
  
  // Source methods
  getSourcesByMonument(monumentId: number): Promise<Source[]>;
  createSource(source: InsertSource): Promise<Source>;
  updateSource(id: number, source: Partial<InsertSource>): Promise<Source | undefined>;
  deleteSource(id: number): Promise<boolean>;
  
  // Photo methods
  getPhotosByMonument(monumentId: number): Promise<PhotoWithUser[]>;
  getPhoto(id: number): Promise<PhotoWithUser | undefined>;
  createPhoto(photo: InsertPhoto): Promise<Photo>;
  updatePhoto(id: number, photo: Partial<InsertPhoto>): Promise<Photo | undefined>;
  deletePhoto(id: number): Promise<boolean>;
  getPendingPhotos(): Promise<PhotoWithUser[]>;
  
  // Photo verification methods
  verifyPhoto(verification: InsertPhotoVerification): Promise<PhotoVerification>;
  getPhotoVerifications(photoId: number): Promise<PhotoVerification[]>;
  
  // Admin stats
  getAdminStats(): Promise<{
    totalMonuments: number;
    pendingPhotos: number;
    totalSources: number;
    activeUsers: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private monuments: Map<number, Monument>;
  private sources: Map<number, Source>;
  private photos: Map<number, Photo>;
  private photoVerifications: Map<number, PhotoVerification>;
  private currentUserId: number;
  private currentMonumentId: number;
  private currentSourceId: number;
  private currentPhotoId: number;
  private currentVerificationId: number;

  constructor() {
    this.users = new Map();
    this.monuments = new Map();
    this.sources = new Map();
    this.photos = new Map();
    this.photoVerifications = new Map();
    this.currentUserId = 1;
    this.currentMonumentId = 1;
    this.currentSourceId = 1;
    this.currentPhotoId = 1;
    this.currentVerificationId = 1;
    
    this.seedData();
  }

  private seedData() {
    // Create admin user
    const admin: User = {
      id: this.currentUserId++,
      username: "admin",
      password: "admin123",
      role: "admin",
      createdAt: new Date(),
    };
    this.users.set(admin.id, admin);

    // Create sample user
    const user: User = {
      id: this.currentUserId++,
      username: "heritage_lover",
      password: "password123",
      role: "user",
      createdAt: new Date(),
    };
    this.users.set(user.id, user);

    // Create sample monuments
    const redFort: Monument = {
      id: this.currentMonumentId++,
      name: "Red Fort (Lal Qila)",
      alternateNames: ["Lal Qila", "Red Fortress"],
      description: "The magnificent fortress-palace built by Emperor Shah Jahan, serving as the Mughal seat of power for nearly 200 years. Built primarily of red sandstone, the structure represents the zenith of Mughal creativity.",
      location: "Old Delhi",
      coordinates: "28.6562,77.2410",
      builtYear: "1638-1648 CE",
      builder: "Emperor Shah Jahan",
      era: "Mughal Empire",
      region: "Shahjahanabad",
      category: "Fortress",
      isUnescoSite: true,
      visitingHours: "9:30 AM - 4:30 PM (Closed Mondays)",
      entryFee: "₹30 (Indians), ₹500 (Foreigners)",
      address: "Netaji Subhash Road, Old Delhi, 110006",
      createdAt: new Date(),
    };
    this.monuments.set(redFort.id, redFort);

    const humayunsTomb: Monument = {
      id: this.currentMonumentId++,
      name: "Humayun's Tomb",
      alternateNames: ["Humayun ka Maqbara"],
      description: "The first garden-tomb on the Indian subcontinent, inspiring the design of the Taj Mahal. Built by Haji Begum, the widow of Humayun, this architectural masterpiece showcases Persian influence.",
      location: "Nizamuddin East, Delhi",
      coordinates: "28.5933,77.2507",
      builtYear: "1565-1572 CE",
      builder: "Haji Begum",
      era: "Mughal Empire",
      region: "Jahanpanah",
      category: "Tomb",
      isUnescoSite: true,
      visitingHours: "6:00 AM - 6:00 PM",
      entryFee: "₹30 (Indians), ₹500 (Foreigners)",
      address: "Mathura Road, Nizamuddin East, New Delhi, 110013",
      createdAt: new Date(),
    };
    this.monuments.set(humayunsTomb.id, humayunsTomb);

    const qutubMinar: Monument = {
      id: this.currentMonumentId++,
      name: "Qutub Minar",
      alternateNames: ["Qutb Minar"],
      description: "The tallest brick minaret in the world, marking the beginning of Islamic rule in Delhi. Built by Qutb-ud-din Aibak and completed by Iltutmish, it stands as a symbol of Delhi Sultanate's power.",
      location: "Mehrauli, South Delhi",
      coordinates: "28.5245,77.1855",
      builtYear: "1192-1220 CE",
      builder: "Qutb-ud-din Aibak",
      era: "Delhi Sultanate",
      region: "Tughlaqabad",
      category: "Minaret",
      isUnescoSite: true,
      visitingHours: "7:00 AM - 5:00 PM",
      entryFee: "₹30 (Indians), ₹500 (Foreigners)",
      address: "Mehrauli, New Delhi, 110030",
      createdAt: new Date(),
    };
    this.monuments.set(qutubMinar.id, qutubMinar);

    // Create sample sources
    const source1: Source = {
      id: this.currentSourceId++,
      monumentId: redFort.id,
      title: "Asar-us-Sanadeed",
      author: "Sir Syed Ahmad Khan",
      volume: "Volume 1",
      page: "23-45",
      year: "1847",
      urduText: "لال قلعہ شاہجہان بادشاہ نے بنوایا تھا اور یہ دہلی کا سب سے خوبصورت قلعہ ہے",
      englishTranslation: "The Red Fort was built by Emperor Shah Jahan and it is the most beautiful fort of Delhi",
      sourceType: "book",
      createdAt: new Date(),
    };
    this.sources.set(source1.id, source1);

    const source2: Source = {
      id: this.currentSourceId++,
      monumentId: redFort.id,
      title: "ASI Archaeological Report",
      author: "Maulana Zafar Hasan",
      volume: "Entry No. 127",
      page: "1916",
      year: "1916",
      urduText: "",
      englishTranslation: "The fort presents a magnificent example of Mughal architecture, with its massive walls rising to a height of 60 feet and stretching for approximately 2.4 kilometers.",
      sourceType: "report",
      createdAt: new Date(),
    };
    this.sources.set(source2.id, source2);

    // Create sample photos
    const photo1: Photo = {
      id: this.currentPhotoId++,
      monumentId: redFort.id,
      uploadedBy: user.id,
      filename: "red_fort_exterior.jpg",
      caption: "Beautiful view of Red Fort's main entrance",
      isVerified: true,
      isApproved: true,
      verificationCount: 5,
      reportCount: 0,
      uploadedAt: new Date(),
    };
    this.photos.set(photo1.id, photo1);

    // Add some pending photos for moderation
    const pendingPhoto1: Photo = {
      id: this.currentPhotoId++,
      monumentId: humayunsTomb.id,
      uploadedBy: user.id,
      filename: "humayuns_tomb_garden.jpg",
      caption: "Morning view of the beautiful Mughal gardens",
      isVerified: false,
      isApproved: false,
      verificationCount: 0,
      reportCount: 0,
      uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    };
    this.photos.set(pendingPhoto1.id, pendingPhoto1);

    const pendingPhoto2: Photo = {
      id: this.currentPhotoId++,
      monumentId: qutubMinar.id,
      uploadedBy: user.id,
      filename: "qutub_minar_sunset.jpg",
      caption: "Golden hour at the tallest brick minaret",
      isVerified: false,
      isApproved: false,
      verificationCount: 1,
      reportCount: 0,
      uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    };
    this.photos.set(pendingPhoto2.id, pendingPhoto2);

    const pendingPhoto3: Photo = {
      id: this.currentPhotoId++,
      monumentId: redFort.id,
      uploadedBy: user.id,
      filename: "lal_qila_diwan_e_aam.jpg",
      caption: "Interior architecture of Diwan-e-Aam",
      isVerified: false,
      isApproved: false,
      verificationCount: 0,
      reportCount: 0,
      uploadedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    };
    this.photos.set(pendingPhoto3.id, pendingPhoto3);
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      ...insertUser,
      id: this.currentUserId++,
      role: insertUser.role || "user",
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getMonuments(filters?: {
    search?: string;
    region?: string;
    era?: string;
    category?: string;
    hasPhotos?: boolean;
  }): Promise<Monument[]> {
    let monuments = Array.from(this.monuments.values());

    if (filters) {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        monuments = monuments.filter(monument => 
          monument.name.toLowerCase().includes(searchLower) ||
          monument.description.toLowerCase().includes(searchLower) ||
          monument.alternateNames?.some(name => name.toLowerCase().includes(searchLower)) ||
          monument.location.toLowerCase().includes(searchLower)
        );
      }

      if (filters.region && filters.region !== "All Regions") {
        monuments = monuments.filter(monument => monument.region === filters.region);
      }

      if (filters.era && filters.era !== "All Eras") {
        monuments = monuments.filter(monument => monument.era === filters.era);
      }

      if (filters.category) {
        monuments = monuments.filter(monument => monument.category === filters.category);
      }

      if (filters.hasPhotos) {
        const monumentsWithPhotos = new Set(
          Array.from(this.photos.values()).map(photo => photo.monumentId)
        );
        monuments = monuments.filter(monument => monumentsWithPhotos.has(monument.id));
      }
    }

    return monuments;
  }

  async getMonument(id: number): Promise<MonumentWithSources | undefined> {
    const monument = this.monuments.get(id);
    if (!monument) return undefined;

    const sources = await this.getSourcesByMonument(id);
    const photos = Array.from(this.photos.values()).filter(photo => photo.monumentId === id);
    
    return {
      ...monument,
      sources,
      photos,
      photoCount: photos.length,
    };
  }

  async createMonument(insertMonument: InsertMonument): Promise<Monument> {
    const monument: Monument = {
      ...insertMonument,
      id: this.currentMonumentId++,
      alternateNames: insertMonument.alternateNames || null,
      coordinates: insertMonument.coordinates || null,
      builtYear: insertMonument.builtYear || null,
      builder: insertMonument.builder || null,
      visitingHours: insertMonument.visitingHours || null,
      entryFee: insertMonument.entryFee || null,
      address: insertMonument.address || null,
      isUnescoSite: insertMonument.isUnescoSite || false,
      createdAt: new Date(),
    };
    this.monuments.set(monument.id, monument);
    return monument;
  }

  async updateMonument(id: number, updateData: Partial<InsertMonument>): Promise<Monument | undefined> {
    const monument = this.monuments.get(id);
    if (!monument) return undefined;

    const updated = { ...monument, ...updateData };
    this.monuments.set(id, updated);
    return updated;
  }

  async deleteMonument(id: number): Promise<boolean> {
    return this.monuments.delete(id);
  }

  async getSourcesByMonument(monumentId: number): Promise<Source[]> {
    return Array.from(this.sources.values()).filter(source => source.monumentId === monumentId);
  }

  async createSource(insertSource: InsertSource): Promise<Source> {
    const source: Source = {
      ...insertSource,
      id: this.currentSourceId++,
      author: insertSource.author || null,
      volume: insertSource.volume || null,
      page: insertSource.page || null,
      year: insertSource.year || null,
      urduText: insertSource.urduText || null,
      englishTranslation: insertSource.englishTranslation || null,
      createdAt: new Date(),
    };
    this.sources.set(source.id, source);
    return source;
  }

  async updateSource(id: number, updateData: Partial<InsertSource>): Promise<Source | undefined> {
    const source = this.sources.get(id);
    if (!source) return undefined;

    const updated = { ...source, ...updateData };
    this.sources.set(id, updated);
    return updated;
  }

  async deleteSource(id: number): Promise<boolean> {
    return this.sources.delete(id);
  }

  async getPhotosByMonument(monumentId: number): Promise<PhotoWithUser[]> {
    const photos = Array.from(this.photos.values()).filter(photo => 
      photo.monumentId === monumentId && photo.isApproved
    );
    
    return photos.map(photo => {
      const uploader = this.users.get(photo.uploadedBy);
      return {
        ...photo,
        uploader: uploader ? { id: uploader.id, username: uploader.username } : { id: 0, username: "Unknown" },
      };
    });
  }

  async getPhoto(id: number): Promise<PhotoWithUser | undefined> {
    const photo = this.photos.get(id);
    if (!photo) return undefined;

    const uploader = this.users.get(photo.uploadedBy);
    return {
      ...photo,
      uploader: uploader ? { id: uploader.id, username: uploader.username } : { id: 0, username: "Unknown" },
    };
  }

  async createPhoto(insertPhoto: InsertPhoto): Promise<Photo> {
    const photo: Photo = {
      ...insertPhoto,
      id: this.currentPhotoId++,
      caption: insertPhoto.caption || null,
      isVerified: insertPhoto.isVerified || false,
      isApproved: insertPhoto.isApproved || false,
      verificationCount: insertPhoto.verificationCount || 0,
      reportCount: insertPhoto.reportCount || 0,
      uploadedAt: new Date(),
    };
    this.photos.set(photo.id, photo);
    return photo;
  }

  async updatePhoto(id: number, updateData: Partial<InsertPhoto>): Promise<Photo | undefined> {
    const photo = this.photos.get(id);
    if (!photo) return undefined;

    const updated = { ...photo, ...updateData };
    this.photos.set(id, updated);
    return updated;
  }

  async deletePhoto(id: number): Promise<boolean> {
    return this.photos.delete(id);
  }

  async getPendingPhotos(): Promise<PhotoWithUser[]> {
    const photos = Array.from(this.photos.values()).filter(photo => !photo.isApproved);
    
    return photos.map(photo => {
      const uploader = this.users.get(photo.uploadedBy);
      return {
        ...photo,
        uploader: uploader ? { id: uploader.id, username: uploader.username } : { id: 0, username: "Unknown" },
      };
    });
  }

  async verifyPhoto(insertVerification: InsertPhotoVerification): Promise<PhotoVerification> {
    const verification: PhotoVerification = {
      ...insertVerification,
      id: this.currentVerificationId++,
      createdAt: new Date(),
    };
    this.photoVerifications.set(verification.id, verification);

    // Update photo verification count
    const photo = this.photos.get(insertVerification.photoId);
    if (photo) {
      photo.verificationCount = (photo.verificationCount || 0) + 1;
      if (photo.verificationCount >= 3) {
        photo.isVerified = true;
      }
      this.photos.set(photo.id, photo);
    }

    return verification;
  }

  async getPhotoVerifications(photoId: number): Promise<PhotoVerification[]> {
    return Array.from(this.photoVerifications.values()).filter(
      verification => verification.photoId === photoId
    );
  }

  async getAdminStats(): Promise<{
    totalMonuments: number;
    pendingPhotos: number;
    totalSources: number;
    activeUsers: number;
  }> {
    return {
      totalMonuments: this.monuments.size,
      pendingPhotos: Array.from(this.photos.values()).filter(photo => !photo.isApproved).length,
      totalSources: this.sources.size,
      activeUsers: this.users.size,
    };
  }
}

import { users, monuments, sources, photos, photoVerifications, type User, type Monument, type Source, type Photo, type PhotoVerification, type InsertUser, type InsertMonument, type InsertSource, type InsertPhoto, type InsertPhotoVerification, type MonumentWithSources, type PhotoWithUser } from "@shared/schema";
import { db } from "./db";
import { eq, and, like, desc, count } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getMonuments(filters?: {
    search?: string;
    region?: string;
    era?: string;
    category?: string;
    hasPhotos?: boolean;
  }): Promise<Monument[]> {
    let query = db.select().from(monuments);
    
    if (filters?.search) {
      query = query.where(like(monuments.name, `%${filters.search}%`));
    }
    if (filters?.region) {
      query = query.where(eq(monuments.region, filters.region));
    }
    if (filters?.era) {
      query = query.where(eq(monuments.era, filters.era));
    }
    if (filters?.category) {
      query = query.where(eq(monuments.category, filters.category));
    }
    
    return await query;
  }

  async getMonument(id: number): Promise<MonumentWithSources | undefined> {
    const [monument] = await db.select().from(monuments).where(eq(monuments.id, id));
    if (!monument) return undefined;

    const monumentSources = await db.select().from(sources).where(eq(sources.monumentId, id));
    const monumentPhotos = await db.select().from(photos).where(eq(photos.monumentId, id));

    return {
      ...monument,
      sources: monumentSources,
      photos: monumentPhotos,
      photoCount: monumentPhotos.length,
    };
  }

  async createMonument(monument: InsertMonument): Promise<Monument> {
    const [createdMonument] = await db
      .insert(monuments)
      .values(monument)
      .returning();
    return createdMonument;
  }

  async updateMonument(id: number, monument: Partial<InsertMonument>): Promise<Monument | undefined> {
    const [updatedMonument] = await db
      .update(monuments)
      .set(monument)
      .where(eq(monuments.id, id))
      .returning();
    return updatedMonument || undefined;
  }

  async deleteMonument(id: number): Promise<boolean> {
    const result = await db.delete(monuments).where(eq(monuments.id, id));
    return result.rowCount > 0;
  }

  async getSourcesByMonument(monumentId: number): Promise<Source[]> {
    return await db.select().from(sources).where(eq(sources.monumentId, monumentId));
  }

  async createSource(source: InsertSource): Promise<Source> {
    const [createdSource] = await db
      .insert(sources)
      .values(source)
      .returning();
    return createdSource;
  }

  async updateSource(id: number, source: Partial<InsertSource>): Promise<Source | undefined> {
    const [updatedSource] = await db
      .update(sources)
      .set(source)
      .where(eq(sources.id, id))
      .returning();
    return updatedSource || undefined;
  }

  async deleteSource(id: number): Promise<boolean> {
    const result = await db.delete(sources).where(eq(sources.id, id));
    return result.rowCount > 0;
  }

  async getPhotosByMonument(monumentId: number): Promise<PhotoWithUser[]> {
    const monumentPhotos = await db
      .select({
        photo: photos,
        uploader: { id: users.id, username: users.username }
      })
      .from(photos)
      .leftJoin(users, eq(photos.uploadedBy, users.id))
      .where(eq(photos.monumentId, monumentId));

    return monumentPhotos.map(row => ({
      ...row.photo,
      uploader: row.uploader || { id: 0, username: "Unknown" }
    }));
  }

  async getPhoto(id: number): Promise<PhotoWithUser | undefined> {
    const [result] = await db
      .select({
        photo: photos,
        uploader: { id: users.id, username: users.username }
      })
      .from(photos)
      .leftJoin(users, eq(photos.uploadedBy, users.id))
      .where(eq(photos.id, id));

    if (!result) return undefined;

    return {
      ...result.photo,
      uploader: result.uploader || { id: 0, username: "Unknown" }
    };
  }

  async createPhoto(photo: InsertPhoto): Promise<Photo> {
    const [createdPhoto] = await db
      .insert(photos)
      .values(photo)
      .returning();
    return createdPhoto;
  }

  async updatePhoto(id: number, photo: Partial<InsertPhoto>): Promise<Photo | undefined> {
    const [updatedPhoto] = await db
      .update(photos)
      .set(photo)
      .where(eq(photos.id, id))
      .returning();
    return updatedPhoto || undefined;
  }

  async deletePhoto(id: number): Promise<boolean> {
    const result = await db.delete(photos).where(eq(photos.id, id));
    return result.rowCount > 0;
  }

  async getPendingPhotos(): Promise<PhotoWithUser[]> {
    const pendingPhotos = await db
      .select({
        photo: photos,
        uploader: { id: users.id, username: users.username }
      })
      .from(photos)
      .leftJoin(users, eq(photos.uploadedBy, users.id))
      .where(eq(photos.isApproved, false))
      .orderBy(desc(photos.uploadedAt));

    return pendingPhotos.map(row => ({
      ...row.photo,
      uploader: row.uploader || { id: 0, username: "Unknown" }
    }));
  }

  async verifyPhoto(verification: InsertPhotoVerification): Promise<PhotoVerification> {
    const [createdVerification] = await db
      .insert(photoVerifications)
      .values(verification)
      .returning();
    return createdVerification;
  }

  async getPhotoVerifications(photoId: number): Promise<PhotoVerification[]> {
    return await db.select().from(photoVerifications).where(eq(photoVerifications.photoId, photoId));
  }

  async getAdminStats(): Promise<{
    totalMonuments: number;
    pendingPhotos: number;
    totalSources: number;
    activeUsers: number;
  }> {
    const [monumentCount] = await db.select({ count: count() }).from(monuments);
    const [pendingPhotoCount] = await db.select({ count: count() }).from(photos).where(eq(photos.isApproved, false));
    const [sourceCount] = await db.select({ count: count() }).from(sources);
    const [userCount] = await db.select({ count: count() }).from(users);

    return {
      totalMonuments: monumentCount.count,
      pendingPhotos: pendingPhotoCount.count,
      totalSources: sourceCount.count,
      activeUsers: userCount.count,
    };
  }
}

export const storage = new DatabaseStorage();
