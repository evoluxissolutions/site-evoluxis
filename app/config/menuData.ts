import { evoluxisServices } from './evoluxisServices';

export interface MenuItem {
    title: string;
    link?: string;
    type?: string;
    isActive?: boolean;
    img?: string;
    btn?: string;
    homes?: MenuItem[];
    children?: MenuItem[];
}

export const headerMenus: MenuItem[] = [
    {
        title: 'Início',
        link: '/',
    },
    {
        title: 'Quem somos',
        link: '/about',
    },
    {
        title: 'Soluções',
        link: '/service',
        children: evoluxisServices.map((service) => ({
            title: service.title,
            link: `/service/${service.slug}`,
        })),
    },
    {
        title: 'Como funciona',
        link: '/faq',
    },
    {
        title: 'Evoluxis Empreendedor',
        link: '/price',
    },
    {
        title: 'Contato',
        link: '/contact',
    },
];
