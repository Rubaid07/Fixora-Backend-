export interface Bounty {
  id: string;
  title: string;
  description: string;
  budget: number;
  status: 'OPEN' | 'SUBMITTED' | 'ACCEPTED' | 'TESTING' | 'DISPUTED' | 'COMPLETED' | 'CANCELLED';
  initialCode: string;
  posterId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBountyInput {
  title: string;
  description: string;
  budget: number;
  initialCode: string;
}

export interface UpdateBountyInput {
  title?: string;
  description?: string;
  budget?: number;
  status?: 'OPEN' | 'SUBMITTED' | 'ACCEPTED' | 'TESTING' | 'DISPUTED' | 'COMPLETED' | 'CANCELLED';
  initialCode?: string;
}
