export interface jsonRes {
  error: boolean;
  message: string;
  user?: {
    _id?: string | null;
    fullName?: string;
    email?: string;
    createdAt?: Date;
    updatedAt?: Date;
  };
  chats?: {
    userId?: string;
    userName?: string;
    name?: string;
    messages?: [
      {
        role?: string;
        isImage?: boolean;
        prompt?: string;
        isPublished?: boolean;
      }
    ];
    createdAt?: Date;
    updatedAt?: Date;
  };
}
