export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          entity_id: string | null
          entity_type: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_type?: string | null
          id?: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_type?: string | null
          id?: string
        }
        Relationships: []
      }
      admin_bookings: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          end_date: string
          guest_contact: string | null
          guest_name: string | null
          id: string
          location: string | null
          notes: string | null
          start_date: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          end_date: string
          guest_contact?: string | null
          guest_name?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_date: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          end_date?: string
          guest_contact?: string | null
          guest_name?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          start_date?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          bank_account: string | null
          bank_branch: string | null
          bank_name: string | null
          bank_swift: string | null
          brand_bg: string | null
          brand_primary: string | null
          company_address: string | null
          company_email: string | null
          company_name: string | null
          company_phone: string | null
          company_whatsapp: string | null
          confirmation_footer: string | null
          created_at: string
          id: number
          instagram_handle: string | null
          invoice_footer: string | null
          logo_url: string | null
          portal_expiry_days: number | null
          quotation_footer: string | null
          quotation_validity_days: number | null
          tagline: string | null
          thank_you_message: string | null
          thank_you_signature: string | null
          thank_you_title: string | null
          updated_at: string
          vat_number: string | null
          vat_rate: number | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          bank_account?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          bank_swift?: string | null
          brand_bg?: string | null
          brand_primary?: string | null
          company_address?: string | null
          company_email?: string | null
          company_name?: string | null
          company_phone?: string | null
          company_whatsapp?: string | null
          confirmation_footer?: string | null
          created_at?: string
          id?: number
          instagram_handle?: string | null
          invoice_footer?: string | null
          logo_url?: string | null
          portal_expiry_days?: number | null
          quotation_footer?: string | null
          quotation_validity_days?: number | null
          tagline?: string | null
          thank_you_message?: string | null
          thank_you_signature?: string | null
          thank_you_title?: string | null
          updated_at?: string
          vat_number?: string | null
          vat_rate?: number | null
          website?: string | null
        }
        Update: {
          bank_account?: string | null
          bank_branch?: string | null
          bank_name?: string | null
          bank_swift?: string | null
          brand_bg?: string | null
          brand_primary?: string | null
          company_address?: string | null
          company_email?: string | null
          company_name?: string | null
          company_phone?: string | null
          company_whatsapp?: string | null
          confirmation_footer?: string | null
          created_at?: string
          id?: number
          instagram_handle?: string | null
          invoice_footer?: string | null
          logo_url?: string | null
          portal_expiry_days?: number | null
          quotation_footer?: string | null
          quotation_validity_days?: number | null
          tagline?: string | null
          thank_you_message?: string | null
          thank_you_signature?: string | null
          thank_you_title?: string | null
          updated_at?: string
          vat_number?: string | null
          vat_rate?: number | null
          website?: string | null
        }
        Relationships: []
      }
      assistant_management_grants: {
        Row: {
          approved_at: string
          client_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          client_id: string
          user_id: string
        }
        Update: {
          approved_at?: string
          client_id?: string
          user_id?: string
        }
        Relationships: []
      }
      b2b_leads: {
        Row: {
          address: string | null
          category: string | null
          created_at: string
          created_by: string | null
          emails: string[]
          id: string
          last_contacted_at: string | null
          lat: number | null
          lng: number | null
          name: string
          notes: string | null
          phone: string | null
          place_id: string | null
          rating: number | null
          search_query: string | null
          status: string
          tags: string[]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          emails?: string[]
          id?: string
          last_contacted_at?: string | null
          lat?: number | null
          lng?: number | null
          name: string
          notes?: string | null
          phone?: string | null
          place_id?: string | null
          rating?: number | null
          search_query?: string | null
          status?: string
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          category?: string | null
          created_at?: string
          created_by?: string | null
          emails?: string[]
          id?: string
          last_contacted_at?: string | null
          lat?: number | null
          lng?: number | null
          name?: string
          notes?: string | null
          phone?: string | null
          place_id?: string | null
          rating?: number | null
          search_query?: string | null
          status?: string
          tags?: string[]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      booking_assignments: {
        Row: {
          booking_id: string
          created_at: string
          created_by: string | null
          end_at: string | null
          id: string
          notes: string | null
          role: string | null
          staff_id: string
          start_at: string | null
          status: Database["public"]["Enums"]["assignment_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          created_by?: string | null
          end_at?: string | null
          id?: string
          notes?: string | null
          role?: string | null
          staff_id: string
          start_at?: string | null
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          created_by?: string | null
          end_at?: string | null
          id?: string
          notes?: string | null
          role?: string | null
          staff_id?: string
          start_at?: string | null
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_assignments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "manual_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_assignments_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_change_requests: {
        Row: {
          admin_notes: string | null
          booking_id: string
          changes: NonNullable<Json>
          created_at: string
          id: string
          message: string | null
          requested_by_email: string | null
          requested_by_name: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["change_request_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          booking_id: string
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          message?: string | null
          requested_by_email?: string | null
          requested_by_name?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["change_request_status"]
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          booking_id?: string
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          message?: string | null
          requested_by_email?: string | null
          requested_by_name?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["change_request_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_change_requests_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "manual_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_tasks: {
        Row: {
          admin_booking_id: string | null
          assignee: string | null
          created_at: string
          due_date: string | null
          id: string
          manual_booking_id: string | null
          notes: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_booking_id?: string | null
          assignee?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          manual_booking_id?: string | null
          notes?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          admin_booking_id?: string | null
          assignee?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          manual_booking_id?: string | null
          notes?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_tasks_admin_booking_id_fkey"
            columns: ["admin_booking_id"]
            isOneToOne: false
            referencedRelation: "admin_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_tasks_manual_booking_id_fkey"
            columns: ["manual_booking_id"]
            isOneToOne: false
            referencedRelation: "manual_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          country: string | null
          created_at: string
          email: string | null
          full_name: string
          id: string
          last_contacted_at: string | null
          notes: string | null
          phone: string | null
          source: string | null
          status: Database["public"]["Enums"]["client_status"]
          tags: string[]
          total_spend: number
          updated_at: string
          vip: boolean
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          tags?: string[]
          total_spend?: number
          updated_at?: string
          vip?: boolean
          whatsapp?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          phone?: string | null
          source?: string | null
          status?: Database["public"]["Enums"]["client_status"]
          tags?: string[]
          total_spend?: number
          updated_at?: string
          vip?: boolean
          whatsapp?: string | null
        }
        Relationships: []
      }
      cms_items: {
        Row: {
          category: string | null
          created_at: string
          cta_href: string | null
          cta_label: string | null
          description: string | null
          eyebrow: string | null
          gallery_urls: string[] | null
          id: string
          image_url: string | null
          kind: string
          meta: NonNullable<Json>
          original_price_zar: number | null
          price_prefix: string | null
          price_suffix: string | null
          price_zar: number | null
          published: boolean
          slug: string
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          cta_href?: string | null
          cta_label?: string | null
          description?: string | null
          eyebrow?: string | null
          gallery_urls?: string[] | null
          id?: string
          image_url?: string | null
          kind: string
          meta?: NonNullable<Json>
          original_price_zar?: number | null
          price_prefix?: string | null
          price_suffix?: string | null
          price_zar?: number | null
          published?: boolean
          slug: string
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          cta_href?: string | null
          cta_label?: string | null
          description?: string | null
          eyebrow?: string | null
          gallery_urls?: string[] | null
          id?: string
          image_url?: string | null
          kind?: string
          meta?: NonNullable<Json>
          original_price_zar?: number | null
          price_prefix?: string | null
          price_suffix?: string | null
          price_zar?: number | null
          published?: boolean
          slug?: string
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      cms_stays: {
        Row: {
          bedrooms: number | null
          created_at: string
          currency: string | null
          data: NonNullable<Json>
          id: string
          image_url: string | null
          location: string | null
          price_per_night: number | null
          published: boolean
          slug: string
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bedrooms?: number | null
          created_at?: string
          currency?: string | null
          data?: NonNullable<Json>
          id?: string
          image_url?: string | null
          location?: string | null
          price_per_night?: number | null
          published?: boolean
          slug: string
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          bedrooms?: number | null
          created_at?: string
          currency?: string | null
          data?: NonNullable<Json>
          id?: string
          image_url?: string | null
          location?: string | null
          price_per_night?: number | null
          published?: boolean
          slug?: string
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      cms_tours: {
        Row: {
          created_at: string
          currency: string | null
          data: NonNullable<Json>
          description: string | null
          duration: string | null
          id: string
          image_url: string | null
          price_from: number | null
          published: boolean
          slug: string
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string | null
          data?: NonNullable<Json>
          description?: string | null
          duration?: string | null
          id?: string
          image_url?: string | null
          price_from?: number | null
          published?: boolean
          slug: string
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string | null
          data?: NonNullable<Json>
          description?: string | null
          duration?: string | null
          id?: string
          image_url?: string | null
          price_from?: number | null
          published?: boolean
          slug?: string
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      cms_vehicles: {
        Row: {
          category: string | null
          created_at: string
          currency: string | null
          data: NonNullable<Json>
          id: string
          image_url: string | null
          price_per_day: number | null
          published: boolean
          slug: string
          sort_order: number
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          currency?: string | null
          data?: NonNullable<Json>
          id?: string
          image_url?: string | null
          price_per_day?: number | null
          published?: boolean
          slug: string
          sort_order?: number
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          currency?: string | null
          data?: NonNullable<Json>
          id?: string
          image_url?: string | null
          price_per_day?: number | null
          published?: boolean
          slug?: string
          sort_order?: number
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          country: string | null
          country_iso: string | null
          created_at: string
          email: string | null
          enquiry_count: number
          first_enquiry_at: string
          id: string
          last_enquiry_at: string
          name: string
          notes: string | null
          phone: string | null
          source_page: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          country_iso?: string | null
          created_at?: string
          email?: string | null
          enquiry_count?: number
          first_enquiry_at?: string
          id?: string
          last_enquiry_at?: string
          name: string
          notes?: string | null
          phone?: string | null
          source_page?: string | null
          updated_at?: string
        }
        Update: {
          country?: string | null
          country_iso?: string | null
          created_at?: string
          email?: string | null
          enquiry_count?: number
          first_enquiry_at?: string
          id?: string
          last_enquiry_at?: string
          name?: string
          notes?: string | null
          phone?: string | null
          source_page?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          body_html: string
          body_text: string | null
          created_at: string
          enabled: boolean
          id: string
          kind: Database["public"]["Enums"]["email_template_kind"]
          subject: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          body_html: string
          body_text?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          kind: Database["public"]["Enums"]["email_template_kind"]
          subject: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body_html?: string
          body_text?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          kind?: Database["public"]["Enums"]["email_template_kind"]
          subject?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          ad_consent: boolean
          admin_notes: string | null
          booking_date: string | null
          booking_value: number | null
          channel: string
          chauffeur_days: number | null
          completed_at: string | null
          contribution: number | null
          created_at: string
          deposit_paid_at: string | null
          direct_costs: number | null
          duplicate_of: string | null
          email: string | null
          gbraid: string | null
          gclid: string | null
          id: string
          is_duplicate: boolean
          is_employment: boolean
          landing_path: string | null
          message: string
          name: string
          party_size: number | null
          phone: string | null
          qualified_at: string | null
          quote_amount: number | null
          quote_sent_at: string | null
          reference: string | null
          service: string | null
          source_page: string | null
          stage: string
          status: Database["public"]["Enums"]["enquiry_status"]
          subject: string
          updated_at: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          wbraid: string | null
        }
        ComputedFields: never
        Insert: {
          ad_consent?: boolean
          admin_notes?: string | null
          booking_date?: string | null
          booking_value?: number | null
          channel?: string
          chauffeur_days?: number | null
          completed_at?: string | null
          contribution?: never
          created_at?: string
          deposit_paid_at?: string | null
          direct_costs?: number | null
          duplicate_of?: string | null
          email?: string | null
          gbraid?: string | null
          gclid?: string | null
          id?: string
          is_duplicate?: boolean
          is_employment?: boolean
          landing_path?: string | null
          message: string
          name: string
          party_size?: number | null
          phone?: string | null
          qualified_at?: string | null
          quote_amount?: number | null
          quote_sent_at?: string | null
          reference?: string | null
          service?: string | null
          source_page?: string | null
          stage?: string
          status?: Database["public"]["Enums"]["enquiry_status"]
          subject: string
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Update: {
          ad_consent?: boolean
          admin_notes?: string | null
          booking_date?: string | null
          booking_value?: number | null
          channel?: string
          chauffeur_days?: number | null
          completed_at?: string | null
          contribution?: never
          created_at?: string
          deposit_paid_at?: string | null
          direct_costs?: number | null
          duplicate_of?: string | null
          email?: string | null
          gbraid?: string | null
          gclid?: string | null
          id?: string
          is_duplicate?: boolean
          is_employment?: boolean
          landing_path?: string | null
          message?: string
          name?: string
          party_size?: number | null
          phone?: string | null
          qualified_at?: string | null
          quote_amount?: number | null
          quote_sent_at?: string | null
          reference?: string | null
          service?: string | null
          source_page?: string | null
          stage?: string
          status?: Database["public"]["Enums"]["enquiry_status"]
          subject?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "enquiries_duplicate_of_fkey"
            columns: ["duplicate_of"]
            isOneToOne: false
            referencedRelation: "enquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          currency: string
          date: string
          id: string
          manual_booking_id: string | null
          note: string | null
          receipt_url: string | null
          supplier_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          date?: string
          id?: string
          manual_booking_id?: string | null
          note?: string | null
          receipt_url?: string | null
          supplier_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          date?: string
          id?: string
          manual_booking_id?: string | null
          note?: string | null
          receipt_url?: string | null
          supplier_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_manual_booking_id_fkey"
            columns: ["manual_booking_id"]
            isOneToOne: false
            referencedRelation: "manual_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers_directory"
            referencedColumns: ["id"]
          },
        ]
      }
      itineraries: {
        Row: {
          booking_code: string | null
          booking_id: string | null
          client_name: string
          created_at: string
          created_by: string | null
          data: NonNullable<Json>
          end_date: string | null
          id: string
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_code?: string | null
          booking_id?: string | null
          client_name?: string
          created_at?: string
          created_by?: string | null
          data?: NonNullable<Json>
          end_date?: string | null
          id?: string
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          booking_code?: string | null
          booking_id?: string | null
          client_name?: string
          created_at?: string
          created_by?: string | null
          data?: NonNullable<Json>
          end_date?: string | null
          id?: string
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "itineraries_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "manual_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      itinerary_images: {
        Row: {
          category: string
          created_at: string
          id: string
          path: string
          tags: string[]
          title: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          path: string
          tags?: string[]
          title?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          path?: string
          tags?: string[]
          title?: string | null
        }
        Relationships: []
      }
      listing_photos: {
        Row: {
          alt_text: string | null
          caption: string | null
          created_at: string
          id: string
          is_cover: boolean
          listing_kind: string
          listing_slug: string
          sort_order: number
          storage_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          id?: string
          is_cover?: boolean
          listing_kind: string
          listing_slug: string
          sort_order?: number
          storage_path: string
          updated_at?: string
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          id?: string
          is_cover?: boolean
          listing_kind?: string
          listing_slug?: string
          sort_order?: number
          storage_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      manual_bookings: {
        Row: {
          amount_paid: number
          balance_due: number
          booking_code: string
          client_email: string | null
          client_name: string
          client_phone: string | null
          client_token: string
          confirmation_message: string | null
          created_at: string
          created_by: string | null
          currency: string
          deposit_amount: number
          end_date: string | null
          id: string
          line_items: NonNullable<Json>
          notes: string | null
          portal_completed_at: string | null
          portal_expires_at: string | null
          quoted_total: number | null
          start_date: string | null
          status: string
          subtotal: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          balance_due?: number
          booking_code?: string
          client_email?: string | null
          client_name: string
          client_phone?: string | null
          client_token?: string
          confirmation_message?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          deposit_amount?: number
          end_date?: string | null
          id?: string
          line_items?: NonNullable<Json>
          notes?: string | null
          portal_completed_at?: string | null
          portal_expires_at?: string | null
          quoted_total?: number | null
          start_date?: string | null
          status?: string
          subtotal?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          balance_due?: number
          booking_code?: string
          client_email?: string | null
          client_name?: string
          client_phone?: string | null
          client_token?: string
          confirmation_message?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          deposit_amount?: number
          end_date?: string | null
          id?: string
          line_items?: NonNullable<Json>
          notes?: string | null
          portal_completed_at?: string | null
          portal_expires_at?: string | null
          quoted_total?: number | null
          start_date?: string | null
          status?: string
          subtotal?: number
          updated_at?: string
        }
        Relationships: []
      }
      partner_applications: {
        Row: {
          admin_notes: string | null
          availability: string
          business_name: string | null
          category: string
          consent: boolean
          created_at: string
          description: string
          details: NonNullable<Json>
          email: string
          full_name: string
          id: string
          location: string
          phone: string
          photo_paths: string[]
          proposed_rates: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          availability: string
          business_name?: string | null
          category: string
          consent?: boolean
          created_at?: string
          description: string
          details?: NonNullable<Json>
          email: string
          full_name: string
          id?: string
          location: string
          phone: string
          photo_paths?: string[]
          proposed_rates: string
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          availability?: string
          business_name?: string | null
          category?: string
          consent?: boolean
          created_at?: string
          description?: string
          details?: NonNullable<Json>
          email?: string
          full_name?: string
          id?: string
          location?: string
          phone?: string
          photo_paths?: string[]
          proposed_rates?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      rental_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          currency: string
          email: string | null
          estimated_total: number | null
          extras: string[]
          id: string
          message: string | null
          name: string
          phone: string | null
          pickup_date: string
          pickup_location: string
          return_date: string
          status: Database["public"]["Enums"]["enquiry_status"]
          updated_at: string
          vehicle_name: string
          vehicle_slug: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          estimated_total?: number | null
          extras?: string[]
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          pickup_date: string
          pickup_location: string
          return_date: string
          status?: Database["public"]["Enums"]["enquiry_status"]
          updated_at?: string
          vehicle_name: string
          vehicle_slug: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          currency?: string
          email?: string | null
          estimated_total?: number | null
          extras?: string[]
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          pickup_date?: string
          pickup_location?: string
          return_date?: string
          status?: Database["public"]["Enums"]["enquiry_status"]
          updated_at?: string
          vehicle_name?: string
          vehicle_slug?: string
        }
        Relationships: []
      }
      staff: {
        Row: {
          assigned_vehicle: string | null
          created_at: string
          currency: string | null
          custom_role_title: string | null
          email: string | null
          full_name: string
          hourly_rate: number | null
          id: string
          languages_spoken: string[]
          license_expiry_date: string | null
          license_number: string | null
          notes: string | null
          pdp_expiry_date: string | null
          phone: string | null
          photo_url: string | null
          role: Database["public"]["Enums"]["staff_role"]
          role_description: string | null
          specialties: string[]
          status: Database["public"]["Enums"]["staff_status"]
          updated_at: string
          user_id: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_vehicle?: string | null
          created_at?: string
          currency?: string | null
          custom_role_title?: string | null
          email?: string | null
          full_name: string
          hourly_rate?: number | null
          id?: string
          languages_spoken?: string[]
          license_expiry_date?: string | null
          license_number?: string | null
          notes?: string | null
          pdp_expiry_date?: string | null
          phone?: string | null
          photo_url?: string | null
          role?: Database["public"]["Enums"]["staff_role"]
          role_description?: string | null
          specialties?: string[]
          status?: Database["public"]["Enums"]["staff_status"]
          updated_at?: string
          user_id?: string | null
          whatsapp?: string | null
        }
        Update: {
          assigned_vehicle?: string | null
          created_at?: string
          currency?: string | null
          custom_role_title?: string | null
          email?: string | null
          full_name?: string
          hourly_rate?: number | null
          id?: string
          languages_spoken?: string[]
          license_expiry_date?: string | null
          license_number?: string | null
          notes?: string | null
          pdp_expiry_date?: string | null
          phone?: string | null
          photo_url?: string | null
          role?: Database["public"]["Enums"]["staff_role"]
          role_description?: string | null
          specialties?: string[]
          status?: Database["public"]["Enums"]["staff_status"]
          updated_at?: string
          user_id?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      supplier_payouts: {
        Row: {
          amount: number
          created_at: string
          currency: string
          due_date: string | null
          id: string
          manual_booking_id: string | null
          note: string | null
          paid_at: string | null
          status: string
          supplier_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          currency?: string
          due_date?: string | null
          id?: string
          manual_booking_id?: string | null
          note?: string | null
          paid_at?: string | null
          status?: string
          supplier_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          due_date?: string | null
          id?: string
          manual_booking_id?: string | null
          note?: string | null
          paid_at?: string | null
          status?: string
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplier_payouts_manual_booking_id_fkey"
            columns: ["manual_booking_id"]
            isOneToOne: false
            referencedRelation: "manual_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_payouts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          category: string
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      suppliers_directory: {
        Row: {
          category: Database["public"]["Enums"]["supplier_category"]
          city: string | null
          company_name: string
          contact_name: string | null
          country: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          last_contacted_at: string | null
          notes: string | null
          phone: string | null
          preferred: boolean
          rate_notes: string | null
          rating: number | null
          services_offered: string[]
          status: Database["public"]["Enums"]["supplier_status"]
          updated_at: string
          website: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          category?: Database["public"]["Enums"]["supplier_category"]
          city?: string | null
          company_name: string
          contact_name?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          phone?: string | null
          preferred?: boolean
          rate_notes?: string | null
          rating?: number | null
          services_offered?: string[]
          status?: Database["public"]["Enums"]["supplier_status"]
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
        }
        Update: {
          category?: Database["public"]["Enums"]["supplier_category"]
          city?: string | null
          company_name?: string
          contact_name?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          last_contacted_at?: string | null
          notes?: string | null
          phone?: string | null
          preferred?: boolean
          rate_notes?: string | null
          rating?: number | null
          services_offered?: string[]
          status?: Database["public"]["Enums"]["supplier_status"]
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_clicks: {
        Row: {
          ad_consent: boolean
          created_at: string
          enquiry_id: string | null
          gbraid: string | null
          gclid: string | null
          id: string
          landing_path: string | null
          path: string | null
          reference: string | null
          referrer: string | null
          service: string | null
          source_label: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          wbraid: string | null
        }
        ComputedFields: never
        Insert: {
          ad_consent?: boolean
          created_at?: string
          enquiry_id?: string | null
          gbraid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          path?: string | null
          reference?: string | null
          referrer?: string | null
          service?: string | null
          source_label?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Update: {
          ad_consent?: boolean
          created_at?: string
          enquiry_id?: string | null
          gbraid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          path?: string | null
          reference?: string | null
          referrer?: string | null
          service?: string | null
          source_label?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_clicks_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "enquiries"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      country_from_phone: {
        Args: { _phone: string }
        Returns: {
          country: string
          iso: string
        }[]
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_booking_by_token: {
        Args: { _token: string }
        Returns: {
          amount_paid: number
          balance_due: number
          booking_code: string
          client_email: string | null
          client_name: string
          client_phone: string | null
          client_token: string
          confirmation_message: string | null
          created_at: string
          created_by: string | null
          currency: string
          deposit_amount: number
          end_date: string | null
          id: string
          line_items: NonNullable<Json>
          notes: string | null
          portal_completed_at: string | null
          portal_expires_at: string | null
          quoted_total: number | null
          start_date: string | null
          status: string
          subtotal: number
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "manual_bookings"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_invoice_settings_by_token: {
        Args: { _token: string }
        Returns: {
          bank_account: string
          bank_branch: string
          bank_name: string
          bank_swift: string
          brand_bg: string
          brand_primary: string
          company_address: string
          company_email: string
          company_name: string
          company_phone: string
          company_whatsapp: string
          confirmation_footer: string
          invoice_footer: string
          logo_url: string
          tagline: string
          thank_you_message: string
          thank_you_signature: string
          thank_you_title: string
          vat_number: string
          vat_rate: number
          website: string
        }[]
      }
      get_listing_photos: {
        Args: { _kind: string; _slug: string }
        Returns: {
          alt_text: string
          caption: string
          id: string
          is_cover: boolean
          listing_kind: string
          listing_slug: string
          sort_order: number
          storage_path: string
        }[]
      }
      get_public_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          brand_bg: string
          brand_primary: string
          company_address: string
          company_email: string
          company_name: string
          company_phone: string
          company_whatsapp: string
          confirmation_footer: string
          instagram_handle: string
          invoice_footer: string
          logo_url: string
          portal_expiry_days: number
          tagline: string
          thank_you_message: string
          thank_you_signature: string
          thank_you_title: string
          website: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_listed_photo_path: { Args: { _path: string }; Returns: boolean }
      listing_is_public: {
        Args: { _kind: string; _slug: string }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "super_admin" | "ops_manager" | "viewer" | "staff"
      assignment_status:
        | "assigned"
        | "confirmed"
        | "en_route"
        | "in_progress"
        | "completed"
        | "cancelled"
      change_request_status: "pending" | "approved" | "declined"
      client_status: "lead" | "client" | "vip" | "archived"
      email_template_kind:
        | "booking_confirmation"
        | "invoice_sent"
        | "payment_received"
        | "payment_overdue"
        | "staff_assignment"
        | "new_inquiry"
        | "quote_response"
        | "welcome"
        | "change_request_received"
        | "change_request_approved"
        | "change_request_declined"
      enquiry_status: "new" | "in_progress" | "done" | "archived"
      staff_role:
        | "driver"
        | "concierge"
        | "guide"
        | "security"
        | "both"
        | "founder"
        | "manager"
        | "operations"
        | "sales"
        | "chef"
        | "host"
        | "pilot"
        | "captain"
        | "photographer"
        | "other"
      staff_status: "active" | "on_leave" | "inactive"
      supplier_category:
        | "transport"
        | "accommodation"
        | "tours"
        | "yachts"
        | "aviation"
        | "security"
        | "wellness"
        | "dining"
        | "events"
        | "photography"
        | "staffing"
        | "other"
      supplier_status: "active" | "pending" | "inactive"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "super_admin", "ops_manager", "viewer", "staff"],
      assignment_status: [
        "assigned",
        "confirmed",
        "en_route",
        "in_progress",
        "completed",
        "cancelled",
      ],
      change_request_status: ["pending", "approved", "declined"],
      client_status: ["lead", "client", "vip", "archived"],
      email_template_kind: [
        "booking_confirmation",
        "invoice_sent",
        "payment_received",
        "payment_overdue",
        "staff_assignment",
        "new_inquiry",
        "quote_response",
        "welcome",
        "change_request_received",
        "change_request_approved",
        "change_request_declined",
      ],
      enquiry_status: ["new", "in_progress", "done", "archived"],
      staff_role: [
        "driver",
        "concierge",
        "guide",
        "security",
        "both",
        "founder",
        "manager",
        "operations",
        "sales",
        "chef",
        "host",
        "pilot",
        "captain",
        "photographer",
        "other",
      ],
      staff_status: ["active", "on_leave", "inactive"],
      supplier_category: [
        "transport",
        "accommodation",
        "tours",
        "yachts",
        "aviation",
        "security",
        "wellness",
        "dining",
        "events",
        "photography",
        "staffing",
        "other",
      ],
      supplier_status: ["active", "pending", "inactive"],
    },
  },
} as const
