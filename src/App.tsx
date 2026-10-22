/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import html2pdf from 'html2pdf.js';
import { Upload, RefreshCw, FileText } from 'lucide-react';

export default function App() {
  // State for all fields
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: 'SV-2026-0001',
    date: new Date().toISOString().split('T')[0],
    
    // Issuer Data (New)
    issuerName: 'SABER VIRTUAL (Acompañamiento Centro de formación CENTRO DE FORMACIÓN INTEGRAL MARGARITA HURTADO)',
    issuerNit: '900277502-1',
    issuerAddress: 'Sede Administrativa: Cra. 38 N° 2- 69',
    issuerCity: 'Barrio 14 de Julio, Cali - Colombia',
    issuerPhone: '314 5127324 / 316 7477635',

    // Student Data
    studentName: '',
    studentId: '',
    studentPhone: '',
    studentCity: '',

    // Payment Details
    paymentConcept: 'Mensualidad Académica - Ciclo Acelerado de Bachillerato',
    totalAmount: 80000,
    applyScholarship: false,
    paymentMonth: '',
    nequiNumber: '314 5127324',
    bancolombiaAccount: '[Número de Cuenta Aquí]',
  });

  const [logo, setLogo] = useState<string>("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAAA1BMVEUAAACnej3aAAAASElEQVR4nO3BMQEAAADCoPVPbQ0PoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4A1OAAAG4122UAAAAAElFTkSuQmCC"); // Placeholder

  const [loading, setLoading] = useState(false);

  // Handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setInvoiceData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogo(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generatePDF = async () => {
    setLoading(true);
    const element = document.getElementById('invoice-preview');
    const opt = {
      margin: [10, 10, 10, 10],
      filename: `Factura_${invoiceData.invoiceNumber}_${invoiceData.studentName || 'Estudiante'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'legal', orientation: 'portrait' }
    };

    try {
        // Add specific class for PDF styling if needed
        element?.classList.add('pdf-mode');
        // @ts-ignore
        await html2pdf().set(opt).from(element).save();
        element?.classList.remove('pdf-mode');
    } catch (err) {
        console.error(err);
        alert('Error al generar PDF');
    }
    setLoading(false);
  };

  // Calculations
  const formatCOP = (amount: number) => {
    return new Intl.NumberFormat('es-CO', {
        style: 'decimal',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
      if(!dateString) return '';
      const date = new Date(dateString + 'T00:00:00');
      const months = [
          'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
          'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
      ];
      return `${date.getDate()} de ${months[date.getMonth()]}, ${date.getFullYear()}`;
  };

  const amount = Number(invoiceData.totalAmount) || 0;
  const scholarship = invoiceData.applyScholarship ? 50000 : 0;
  const subtotal = amount + scholarship;
  const total = amount;

  return (
    <div className="app-container">
       {/* Left Panel */}
       <div className="control-panel">
            <div className="app-header">
                <h1>⚡ Invoice Pro</h1>
                <p>Sistema de Generación de Facturas Académicas</p>
            </div>

            <form>
                <div className="section-title">Información General</div>
                <div className="form-group">
                    <label>Número de Factura</label>
                    <input type="text" name="invoiceNumber" value={invoiceData.invoiceNumber} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Fecha de Emisión</label>
                    <input type="date" name="date" value={invoiceData.date} onChange={handleChange} required />
                </div>

                {/* NUEVA SECCIÓN: DATOS DEL EMISOR */}
                <div className="section-title">Datos del Emisor</div>
                <div className="form-group">
                    <label>Nombre / Razón Social</label>
                    <input type="text" name="issuerName" value={invoiceData.issuerName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>NIT</label>
                    <input type="text" name="issuerNit" value={invoiceData.issuerNit} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Dirección / Sede</label>
                    <input type="text" name="issuerAddress" value={invoiceData.issuerAddress} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Ciudad / Ubicación</label>
                    <input type="text" name="issuerCity" value={invoiceData.issuerCity} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Teléfono Emisor</label>
                    <input type="text" name="issuerPhone" value={invoiceData.issuerPhone} onChange={handleChange} required />
                </div>

                <div className="section-title">Datos del Estudiante</div>
                <div className="form-group">
                    <label>Nombre del Estudiante</label>
                    <input type="text" name="studentName" value={invoiceData.studentName} onChange={handleChange} placeholder="Ej: María García López" required />
                </div>

                <div className="form-group">
                    <label>Cédula / T.I.</label>
                    <input type="text" name="studentId" value={invoiceData.studentId} onChange={handleChange} placeholder="Ej: 1234567890" required />
                </div>

                <div className="form-group">
                    <label>Teléfono Estudiante</label>
                    <input type="tel" name="studentPhone" value={invoiceData.studentPhone} onChange={handleChange} placeholder="Ej: 300 123 4567" required />
                </div>

                <div className="form-group">
                    <label>Ciudad Estudiante</label>
                    <input type="text" name="studentCity" value={invoiceData.studentCity} onChange={handleChange} placeholder="Ej: Cali" required />
                </div>

                <div className="section-title">Detalles del Pago</div>
                <div className="form-group">
                    <label>Concepto del Pago</label>
                    <textarea name="paymentConcept" value={invoiceData.paymentConcept} onChange={handleChange} placeholder="Ej: Mensualidad Académica - Ciclo Acelerado de Bachillerato"></textarea>
                </div>

                <div className="form-group">
                    <label>Valor Total (COP)</label>
                    <input type="number" name="totalAmount" value={invoiceData.totalAmount} onChange={handleChange} min="0" step="1000" required />
                </div>

                <div className="form-group">
                    <div className="checkbox-group">
                        <input type="checkbox" name="applyScholarship" id="applyScholarship" checked={invoiceData.applyScholarship} onChange={handleChange} />
                        <label htmlFor="applyScholarship">Aplicar Beca de Matrícula (+$50.000 al subtotal)</label>
                    </div>
                </div>

                <div className="form-group">
                    <label>Mes de Pago</label>
                    <input type="text" name="paymentMonth" value={invoiceData.paymentMonth} onChange={handleChange} placeholder="Ej: Febrero 2026" required />
                </div>

                <div className="form-group">
                    <label>Nequi / Daviplata</label>
                    <input type="text" name="nequiNumber" value={invoiceData.nequiNumber} onChange={handleChange} placeholder="Número de teléfono" />
                </div>

                <div className="form-group">
                    <label>Bancolombia (Tipo de Cuenta)</label>
                    <input type="text" name="bancolombiaAccount" value={invoiceData.bancolombiaAccount} onChange={handleChange} placeholder="Ej: Ahorros 12345678" />
                </div>

                <div className="form-group">
                    <label>Logo de la Institución</label>
                    <div className="file-upload-wrapper">
                        <label className="file-upload-btn">
                            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                                <Upload size={16} /> Cargar Logo
                            </div>
                            <input type="file" onChange={handleLogoChange} accept="image/*" />
                        </label>
                        {logo && (
                            <div className="logo-preview">
                                <img src={logo} alt="Logo Preview" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="btn-group">
                    <button type="button" className="btn btn-primary" onClick={generatePDF} disabled={loading}>
                        {loading ? <RefreshCw className="animate-spin" size={18} /> : <FileText size={18} />}
                        <span className="btn-text">{loading ? 'Generando...' : 'Generar PDF'}</span>
                    </button>
                </div>
            </form>
       </div>

       {/* Right Panel */}
       <div className="preview-panel">
          <div id="invoice-preview" className="invoice-paper">
                <div className="invoice-content">
                    <header>
                        <div className="logo-container">
                            <div className="logo-placeholder">
                                {logo ? <img src={logo} alt="Logo Saber Virtual" /> : 'LOGO'}
                            </div>
                            <h2 className="institution-name">Saber Virtual</h2>
                            <p style={{fontSize: '11px', margin: 0}}>Conecta con el conocimiento</p>
                        </div>
                        <div className="invoice-title">
                            <h1>FACTURA</h1>
                            <div className="invoice-number">N° {invoiceData.invoiceNumber}</div>
                            <p style={{marginTop: '10px'}}><strong>Fecha:</strong> <span>{formatDate(invoiceData.date)}</span></p>
                        </div>
                    </header>

                    <div className="info-grid">
                        <div className="info-box">
                            <h3>EMISOR</h3>
                            <div className="info-content">
                                <strong>{invoiceData.issuerName}</strong><br />
                                NIT: {invoiceData.issuerNit}<br />
                                {invoiceData.issuerAddress}<br />
                                {invoiceData.issuerCity}<br />
                                Teléfono: {invoiceData.issuerPhone}
                            </div>
                        </div>
                        <div className="info-box">
                            <h3>CLIENTE / ESTUDIANTE</h3>
                            <div className="info-content">
                                <strong>NOMBRE:</strong> <span>{invoiceData.studentName || '_________________________________'}</span><br />
                                <strong>C.C./T.I.:</strong> <span>{invoiceData.studentId || '_________________________________'}</span><br />
                                <strong>TELÉFONO:</strong> <span>{invoiceData.studentPhone || '_________________________________'}</span><br />
                                <strong>CIUDAD:</strong> <span>{invoiceData.studentCity || '_________________________________'}</span>
                            </div>
                        </div>
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Descripción de los Servicios Académicos</th>
                                <th className="text-right">Cantidad</th>
                                <th className="text-right">Valor Unitario</th>
                                <th className="text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>{invoiceData.paymentConcept}</td>
                                <td className="text-right">1</td>
                                <td className="text-right">$ {formatCOP(amount)}</td>
                                <td className="text-right">$ {formatCOP(amount)}</td>
                            </tr>
                            <tr>
                                <td>Derecho a Grado y Certificación (Proyectado)</td>
                                <td className="text-right">1</td>
                                <td className="text-right">$ 0</td>
                                <td className="text-right">$ 0</td>
                            </tr>
                            {invoiceData.applyScholarship && (
                                <tr>
                                    <td>Matrícula e Inscripción (Beca del 100%)</td>
                                    <td className="text-right">1</td>
                                    <td className="text-right" style={{textDecoration: 'line-through', color: '#999'}}>$ 50.000</td>
                                    <td className="text-right">$ 0</td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <div className="totals-container">
                        <table className="totals-table">
                            <tbody>
                                <tr>
                                    <td>Subtotal:</td>
                                    <td className="text-right">$ {formatCOP(subtotal)}</td>
                                </tr>
                                {invoiceData.applyScholarship && (
                                    <tr>
                                        <td>Descuentos (Becas):</td>
                                        <td className="text-right">-$ 50.000</td>
                                    </tr>
                                )}
                                <tr className="grand-total">
                                    <td>TOTAL A PAGAR:</td>
                                    <td className="text-right">$ {formatCOP(total)} COP</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="payment-methods">
                        <h4>Instrucciones de Pago</h4>
                        <p>Por favor, realice su transferencia a los canales autorizados:</p>
                        <ul>
                            <li><strong>Nequi / Daviplata:</strong> <span>{invoiceData.nequiNumber}</span></li>
                            <li><strong>Bancolombia (Ahorros):</strong> <span>{invoiceData.bancolombiaAccount}</span></li>
                            <li><strong>Referencia:</strong> <span>{invoiceData.studentName || '[Nombre]'} - {invoiceData.paymentMonth || '[Mes]'}</span></li>
                        </ul>
                    </div>

                    <div className="secretaria-firma">
                        <div className="linea-firma"></div>
                        <p style={{margin: 0, fontSize: '12px', color: '#666'}}>Secretaria General</p>
                    </div>

                    <footer>
                        <p>
                            SABER VIRTUAL en convenio con el Centro de formación CENTRO DE FORMACIÓN INTEGRAL MARGARITA HURTADO| NIT: 900277502-1 |RECONOCIMIENTO OFICIAL 2420 DE DICIEMBRE 10 DEL 2.002 
                            | RESOLUCIÓN 0839 ENERO 8 DEL 2.010<br />
                            REGULADO BAJO EL DECRETO 299 DEL 2009 DEL MINISTERIO DE EDUCACIÓN NACIONAL.<br />
                            Buenaventura, Valle del Cauca, Colombia.
                        </p>
                    </footer>
                </div>
          </div>
       </div>
    </div>
  );
}
