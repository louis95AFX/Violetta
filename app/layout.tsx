import './style.css';import type {Metadata} from 'next';import type {ReactNode} from 'react';
export const metadata:Metadata={title:'Violetta’s Music Room | Violet Molefe',description:'R&B and gospel covers, live performances and bookings with Violet Molefe.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
