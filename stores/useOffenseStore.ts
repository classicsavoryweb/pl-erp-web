
import { create } from "zustand";
import { getOffenses as fetchOffense } from "@/api/offenses";

interface OffenseStore {
    offense: any[];
    loading: boolean;
    getOffenses: () => Promise<void>;
}

export const useOffenseStore = create<OffenseStore>()((set, get) => ({
    offense: [],
    loading: false,

    getOffenses: async () => {
        if (get().offense.length > 0 || get().loading) return;

        try {
            set({ loading: true });

            const resp = await fetchOffense();
            if (!resp.error) {
                set({
                    offense: resp.data.offenses ?? [],
                    loading: false
                });
            } else {
                set({
                    offense: [],
                    loading: false
                });
            }

        } catch (error) {
            set({
                offense: [],
                loading: false
            });
        }
    },
}));
