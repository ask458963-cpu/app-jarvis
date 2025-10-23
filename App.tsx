
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DiaryEntryForm from './components/DiaryEntryForm';
import DiaryList from './components/DiaryList';
import DailySummary from './components/DailySummary';
import ImageEditor from './components/ImageEditor';
import { Mood } from './types';
import type { DiaryEntry, View, DailyReport } from './types';
import { generateDailyReport } from './services/geminiService';


const initialEntries: DiaryEntry[] = [
    {
        id: 1,
        timestamp: new Date(),
        text: "Meeting with the sales team went great. We made solid progress on the Q3 goals. Next meeting is scheduled for Monday.",
        mood: Mood.Productive,
        tags: ['work', 'meeting']
    },
    {
        id: 2,
        timestamp: new Date(),
        text: "Feeling a bit stressed about the upcoming project deadline. Took a 30-minute walk to clear my head.",
        mood: Mood.Stressed,
        tags: ['health', 'work']
    }
];

const App: React.FC = () => {
    const [view, setView] = useState<View>('diary');
    const [entries, setEntries] = useState<DiaryEntry[]>(initialEntries);
    const [dailyReport, setDailyReport] = useState<DailyReport | null>(null);
    const [isReportLoading, setIsReportLoading] = useState(false);
    const [reportError, setReportError] = useState<string | null>(null);

    const addEntry = (entry: Omit<DiaryEntry, 'id' | 'timestamp' | 'tags'>) => {
        const newEntry: DiaryEntry = {
            ...entry,
            id: Date.now(),
            timestamp: new Date(),
            tags: [], // Auto-tagging can be implemented here
        };
        setEntries(prevEntries => [...prevEntries, newEntry]);
    };

    const handleGenerateReport = async () => {
        setIsReportLoading(true);
        setReportError(null);
        try {
            const report = await generateDailyReport(entries);
            setDailyReport(report);
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
            setReportError(errorMessage);
        } finally {
            setIsReportLoading(false);
        }
    };

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans">
            <div 
                className="absolute inset-0 h-full w-full bg-transparent bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]">
            </div>
            <div className="container mx-auto p-4 md:p-8 relative z-10">
                <Header currentView={view} setCurrentView={setView} />
                <main className="mt-8">
                    {view === 'diary' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2 space-y-8">
                                <DiaryEntryForm addEntry={addEntry} />
                                <DiaryList entries={entries} />
                            </div>
                            <div className="lg:col-span-1">
                                <DailySummary 
                                    report={dailyReport}
                                    isLoading={isReportLoading}
                                    error={reportError}
                                    onGenerate={handleGenerateReport}
                                />
                            </div>
                        </div>
                    ) : (
                        <ImageEditor />
                    )}
                </main>
            </div>
        </div>
    );
}

export default App;
