import { useState } from 'react';
import { Modal } from './Modal';
import { Tabs } from './Tabs';
import { Disclosure } from './Disclosure';

// Import shadcn UI components
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import * as ShadcnUI from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

export default function PlaygroundDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabItems = [
    { id: '1', label: 'Overview', content: <p>Custom Tab 1 Content</p> },
    { id: '2', label: 'Settings', content: <p>Custom Tab 2 Content</p> },
  ];

  return (
    <div className="max-w-3xl mx-auto p-8 space-y-12 bg-white min-h-screen text-slate-900">
      <h1 className="text-3xl font-bold border-b pb-4">FE-05: Accessible Component Playground</h1>

      {/* 1. Custom Hand-Written Components */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-blue-600">1. Custom Components (Hand-Written)</h2>
        
        <div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
          >
            Open Custom Modal
          </button>
          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Custom Modal Title">
            <p>This modal traps focus and closes with the Escape key or Close button.</p>
          </Modal>
        </div>

        <div className="pt-4">
          <h3 className="font-semibold mb-2">Custom Tabs</h3>
          <Tabs items={tabItems} ariaLabel="Demo Tabs" />
        </div>

        <div className="pt-4">
          <h3 className="font-semibold mb-2">Custom Disclosure</h3>
          <Disclosure title="Click to Expand Details">
            <p>This content toggles using a native button with aria-expanded attributes.</p>
          </Disclosure>
        </div>
      </section>

      {/* 2. shadcn/ui Components */}
      <section className="space-y-4 pt-8 border-t">
        <h2 className="text-2xl font-semibold text-purple-600">2. shadcn/ui Generated Components</h2>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open shadcn Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>shadcn Dialog Title</DialogTitle>
            </DialogHeader>
            <p>This dialog uses Radix Portals and locks body scroll.</p>
          </DialogContent>
        </Dialog>

        <div className="pt-4">
          <h3 className="font-semibold mb-2">shadcn Tabs</h3>
          <ShadcnUI.Tabs defaultValue="tab1">
            <ShadcnUI.TabsList>
              <ShadcnUI.TabsTrigger value="tab1">Tab 1</ShadcnUI.TabsTrigger>
              <ShadcnUI.TabsTrigger value="tab2">Tab 2</ShadcnUI.TabsTrigger>
            </ShadcnUI.TabsList>
            <ShadcnUI.TabsContent value="tab1">shadcn Tab 1 Content</ShadcnUI.TabsContent>
            <ShadcnUI.TabsContent value="tab2">shadcn Tab 2 Content</ShadcnUI.TabsContent>
          </ShadcnUI.Tabs>
        </div>
      </section>
    </div>
  );
}