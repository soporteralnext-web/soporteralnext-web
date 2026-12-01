/**
 * Tipos de la base de datos. Se mantienen a mano y reflejan exactamente la
 * migración de `supabase/migrations`. Regenerables con:
 * `supabase gen types typescript --project-id ybdzphmotdtvphwkaovk`.
 */

export interface Database {
  public: {
    Tables: {
      solicitudes_contacto: {
        Row: {
          id: string;
          created_at: string;
          nombre_cliente: string;
          telefono_whatsapp: string;
          email: string | null;
          categoria_servicio: string;
          descripcion_requerimiento: string;
          estado: string;
          origen: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          nombre_cliente: string;
          telefono_whatsapp: string;
          email?: string | null;
          categoria_servicio: string;
          descripcion_requerimiento: string;
          estado?: string;
          origen?: string;
        };
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type ContactRequestInsert = Database['public']['Tables']['solicitudes_contacto']['Insert'];
