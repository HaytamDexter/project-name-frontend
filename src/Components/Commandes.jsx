import React, { useEffect, useState } from 'react'
import '../Styles/Commandes.css';
import useAuthContext from './Context/AuthContext';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function HomeCommandes() {
    const { getcommandesByuser, userCommandes, user } = useAuthContext();

    const shippingPercentage = 0.10; // 10% shipping

    useEffect(() => {
        if (user) {
            getcommandesByuser(user.id);
        };
    }, [user]);
    const downloadPdf = () => {
        const options = {
            scale: 3,
            logging: false,
            scrollX: 0,
            scrollY: -window.scrollY,
        };
    
        const promises = [];
        const elements = document.querySelectorAll('.about');
        elements.forEach((element, index) => {
            promises.push(
                html2canvas(element, options).then((canvas) => {
                    const imgData = canvas.toDataURL('image/jpeg', 1);
                    const pdf = new jsPDF('p', 'mm');
                    pdf.addImage(imgData, 'JPEG',-57, 0, 320, 100);
                    pdf.save(`order_${index + 1}.pdf`);
                })
            );
        });
    
        Promise.all(promises).then(() => {
            console.log('PDFs generated successfully');
        });
      };
    return (
        <div>
            {userCommandes.map(commande => {
                let subtotal = 0;
                let shippingCost = 0;
                let totalAmount = 0;

                // Calculate subtotal for each order
                commande.product.forEach(prod => {
                    subtotal += prod.prix * prod.pivot.quantity;
                });

                // Calculate shipping cost for each order
                shippingCost = subtotal * shippingPercentage;

                // Calculate total amount for each order
                totalAmount = subtotal + shippingCost;

                return (
                    <div className='about' id='commandes' key={commande.id}>
                        <div className='styled-list'>
                            <ul className='list'>
                                <li><strong>Order Number:</strong> <b>{commande.id}</b> </li>
                            </ul>
                            <ul className='list'>
                                <li><strong>Date:</strong> <b>{Date(commande.created_at)}</b></li>
                            </ul>
                            <ul className='list'>
                                <li><strong>Email:</strong> <b>{commande.user.email}</b> </li>
                            </ul>
                            <ul className='list'>
                                <li><strong>Total:</strong> <b>{totalAmount}</b> </li>
                            </ul>
                        </div>
                        <div className="styled-table">
                            <h2>ORDER DETAILS</h2>
                            <table>
                                <thead>
                                    <tr>
                                        <th>PRODUCT</th>
                                        <th className='totalth'>TOTAL</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {commande.product.map(prod => (
                                        <tr key={prod.id}>
                                            <td>{prod.nom} x {prod.pivot.quantity}</td>
                                            <td className='totaltd'>{prod.prix * prod.pivot.quantity} MAD</td>
                                        </tr>   
                                    ))}{commande.panier &&
                                    <tr>
                                     <td><strong>Cart</strong></td>
                                     <td className='totaltd'><b><a rel="stylesheet" href={commande.panier} target="_blank" >Check</a></b></td>

                                    </tr>}
                                    <tr>
                                        <td><strong>Subtotal:</strong></td>
                                        <td className='totaltd'><strong>{subtotal} MAD</strong></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Shipping:</strong></td>
                                        <td className='totaltd'><strong>{shippingCost} MAD</strong></td>
                                    </tr>
                                    <tr>
                                        <td><strong>TOTAL:</strong></td>
                                        <td className='totaltd'><strong>{totalAmount} MAD</strong></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <br/>
                        <br/>
                        <br/>

                    </div>
                );
            })}
        <button className='btn btn-dark' style={{width:'50%'}}  type="submit" onClick={downloadPdf}>Download Pdf</button>         
        </div>
    );
}

export default HomeCommandes;
