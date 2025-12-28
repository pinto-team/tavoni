// Ticket resource
export interface TicketResource {
  id: number;
  status: number;
  status_label: string;
  created_at: string;
  updated_at: string;
  ownerable: CustomerResource;
  replies: TicketReplyResource[];
}

// Ticket reply resource
export interface TicketReplyResource {
  id: number;
  description: string;
  created_at: string;
  updated_at: string;
  sender: CustomerResource | ManagerResource;
  uploads: UploadResource[];
}

// Customer resource (simplified)
export interface CustomerResource {
  id: number;
  name: string;
  mobile: string;
  avatar?: string;
}

// Manager resource (simplified)
export interface ManagerResource {
  id: number;
  name: string;
  avatar?: string;
}

// Upload resource for ticket attachments
export interface UploadResource {
  id: number;
  main_url: string;
  thumb_url: string;
}

// Create ticket request
export interface TicketCreateRequest {
  description: string;
  upload_ids?: number[];
}
