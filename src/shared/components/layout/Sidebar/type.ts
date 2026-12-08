export interface SidebarProps {
    list: {
        label: string;
        path: string;
        icon: React.ReactNode;
        id: string;
    }   [];
    open: boolean;
}
