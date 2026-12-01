
import { create } from "zustand";
import { getSanctions as fetchSanctions } from "@/api/offenses";

interface SanctionStore {
    sanction: any[];
    loading: boolean;
    getSanctions: () => Promise<void>;
}

export const useOffenceSanctionStore = create<SanctionStore>()((set, get) => ({
    sanction: [],
    loading: false,

    getSanctions: async () => {
        if (get().sanction.length > 0 || get().loading) return;

        try {
            set({ loading: true });

            const resp = await fetchSanctions();
            console.log(resp.data,'test');

            if (!resp.error) {
                set({
                    sanction: resp.data.sanctions ?? [],
                    loading: false
                });
            } else {
                set({
                    sanction: [],
                    loading: false
                });
            }

        } catch (error) {
            set({
                sanction: [],
                loading: false
            });
        }
    },
}));
