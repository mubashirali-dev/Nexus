import React, { useState, useRef, useEffect } from 'react';
import { FileText, Upload, Download, Trash2, Share2, PenTool, X, Eye, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { format } from 'date-fns';

// Types
type DocumentStatus = 'draft' | 'review' | 'signed';

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  lastModified: Date;
  status: DocumentStatus;
  shared: boolean;
  signatories: string[];
}

// Mock Data
const initialDocuments: Document[] = [
  {
    id: '1',
    name: 'Seed Investment Agreement.pdf',
    type: 'PDF',
    size: '2.4 MB',
    lastModified: new Date('2024-02-15'),
    status: 'review',
    shared: true,
    signatories: []
  },
  {
    id: '2',
    name: 'NDA - TechCorp.pdf',
    type: 'PDF',
    size: '1.2 MB',
    lastModified: new Date('2024-02-10'),
    status: 'draft',
    shared: false,
    signatories: []
  },
  {
    id: '3',
    name: 'Partnership Contract.docx',
    type: 'DOCX',
    size: '3.2 MB',
    lastModified: new Date('2024-02-05'),
    status: 'signed',
    shared: true,
    signatories: ['John Doe']
  },
];

import { Walkthrough } from '../../components/ui/Walkthrough';

export const DocumentsPage: React.FC = () => {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isSigningOpen, setIsSigningOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Signature Pad Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Walkthrough Steps
  const steps = [
    {
        target: 'body',
        content: 'Welcome to the Document Chamber! Here you can upload, review, and sign documents.',
        placement: 'center' as const,
    },
    {
        target: '#upload-btn',
        content: 'Upload new contracts, NDAs, or agreements here.',
    },
    {
        target: '#document-list',
        content: 'View your files, track their status, and perform actions like signing or sharing.',
    }
  ];

  // File Upload Handler
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newDoc: Document = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
        lastModified: new Date(),
        status: 'draft',
        shared: false,
        signatories: []
      };
      setDocuments([newDoc, ...documents]);
    }
  };

  // Status Badge Helper
  const getStatusBadge = (status: DocumentStatus) => {
    switch (status) {
      case 'signed':
        return <Badge variant="success">Signed</Badge>;
      case 'review':
        return <Badge variant="warning">In Review</Badge>;
      case 'draft':
      default:
        return <Badge variant="gray">Draft</Badge>;
    }
  };

  // Signature Pad Logic
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    ctx.beginPath();
    ctx.moveTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    ctx.lineTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.closePath();
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const saveSignature = () => {
    if (selectedDoc) {
      setDocuments(docs => docs.map(d => 
        d.id === selectedDoc.id 
          ? { ...d, status: 'signed', signatories: [...d.signatories, 'Me'] } 
          : d
      ));
      setIsSigningOpen(false);
      setSelectedDoc(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Walkthrough steps={steps} pageKey="documents" />
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Chamber</h1>
          <p className="text-gray-600">Prepare, review, and sign your contracts</p>
        </div>
        
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleFileUpload} 
        />
        <Button 
          id="upload-btn"
          leftIcon={<Upload size={18} />}
          onClick={() => fileInputRef.current?.click()}
        >
          Upload Document
        </Button>
      </div>
      
      {/* Document List */}
      <Card id="document-list">
        <CardHeader>
          <h2 className="text-lg font-medium text-gray-900">Files</h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Modified</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {documents.map(doc => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FileText size={20} className="text-gray-400 mr-3" />
                        <span className="text-sm font-medium text-gray-900">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(doc.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {doc.size}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(doc.lastModified, 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => {
                            setSelectedDoc(doc);
                            setIsPreviewOpen(true);
                          }}
                        >
                          <Eye size={16} />
                        </Button>
                        
                        {doc.status !== 'signed' && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            leftIcon={<PenTool size={14} />}
                            className="text-primary-600 border-primary-200"
                            onClick={() => {
                              setSelectedDoc(doc);
                              setIsSigningOpen(true);
                            }}
                          >
                            Sign
                          </Button>
                        )}
                        
                        <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700">
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Preview Modal */}
      {isPreviewOpen && selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[80vh] flex flex-col m-4">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-semibold">{selectedDoc.name}</h3>
              <button 
                onClick={() => setIsPreviewOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 p-8 bg-gray-100 overflow-y-auto flex items-center justify-center">
               <div className="bg-white shadow-lg p-12 min-h-[500px] w-full max-w-2xl text-center">
                  <FileText size={64} className="text-gray-300 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedDoc.name}</h2>
                  <p className="text-gray-500 mb-8">This is a preview of the document content.</p>
                  
                  {selectedDoc.status === 'signed' && (
                    <div className="border-2 border-green-500 rounded-lg p-4 inline-block bg-green-50">
                        <CheckCircle size={32} className="text-green-500 mx-auto mb-2" />
                        <p className="text-green-700 font-bold uppercase tracking-wider">Signed</p>
                        <p className="text-xs text-green-600 mt-1">{format(new Date(), 'MMM d, yyyy')}</p>
                    </div>
                  )}
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Signature Modal */}
      {isSigningOpen && selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-semibold">Sign Document</h3>
              <button 
                onClick={() => setIsSigningOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6">
              <p className="mb-4 text-sm text-gray-600">
                Please provide your e-signature below for <strong>{selectedDoc.name}</strong>.
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 mb-4 cursor-crosshair">
                <canvas
                  ref={canvasRef}
                  width={460}
                  height={200}
                  className="w-full h-48 touch-none"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  // Touch support
                  onTouchStart={(e) => {
                    const touch = e.touches[0];
                    const canvas = canvasRef.current;
                    if (!canvas) return;
                    const rect = canvas.getBoundingClientRect();
                    const scaleX = canvas.width / rect.width;
                    const scaleY = canvas.height / rect.height;
                    
                    setIsDrawing(true);
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                        ctx.beginPath();
                        ctx.moveTo((touch.clientX - rect.left) * scaleX, (touch.clientY - rect.top) * scaleY);
                    }
                  }}
                  onTouchMove={(e) => {
                    if (!isDrawing) return;
                    e.preventDefault(); // Prevent scrolling
                    const touch = e.touches[0];
                    const canvas = canvasRef.current;
                    if (!canvas) return;
                    const rect = canvas.getBoundingClientRect();
                    const scaleX = canvas.width / rect.width;
                    const scaleY = canvas.height / rect.height;
                    
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                        ctx.lineTo((touch.clientX - rect.left) * scaleX, (touch.clientY - rect.top) * scaleY);
                        ctx.stroke();
                    }
                  }}
                  onTouchEnd={stopDrawing}
                />
              </div>
              
              <div className="flex justify-between items-center">
                <Button variant="ghost" size="sm" onClick={clearSignature} className="text-gray-500">
                  Clear
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setIsSigningOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={saveSignature}>
                    Sign & Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};