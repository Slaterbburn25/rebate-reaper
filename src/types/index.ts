
export interface Claim {
  id: string;
  type: 'car_finance' | 'rail_delay' | 'subscription';
  title: string;
  description: string;
  estimatedValue: number;
  confidence: number;
  action: string;
  status: 'pending' | 'reaping' | 'reaped';
}

export interface Email {
  subject: string;
  body: string;
}
