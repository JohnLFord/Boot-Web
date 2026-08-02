export interface Post {
  id: string;
  title: string;
  platform: string;
  content: string;
  createdAt: string;    
}

export interface Platform {
    id: string;
    name: string;
    icon: string;   
}

export interface User {
    id: string;
    username: string;
    email: string;
    password: string;    
}
export interface Message {
id: string;
text: string;
}