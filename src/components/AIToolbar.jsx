import { useState } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import { HiSparkles, HiTag, HiDocumentText } from 'react-icons/hi2';
import { RiMagicLine, RiEditLine, RiScissorsLine } from 'react-icons/ri';
import './AIToolbar.css';

const AIToolbar = ({ content, onContentUpdate, onSummaryUpdate, onTagsUpdate }) => {
    const [loading, setLoading] = useState(null);

    const handleAI = async (action) => {
        if (!content || content.replace(/<[^>]*>/g, '').trim().length < 10) {
            toast.error('Write some content first before using AI tools');
            return;
        }

        setLoading(action);
        try {
            if (action === 'summarize') {
                const res = await api.post('/ai/summarize', { content });
                if (onSummaryUpdate) onSummaryUpdate(res.data.summary);
                toast.success('Summary generated!');
            } else if (action === 'suggest-tags') {
                const res = await api.post('/ai/suggest-tags', { content });
                if (onTagsUpdate) onTagsUpdate(res.data.tags);
                toast.success('Tags suggested!');
            } else {
                const res = await api.post('/ai/improve', { content, mode: action });
                if (action === 'title') {
                    if (onContentUpdate) onContentUpdate(res.data.result, 'title');
                    toast.success('Title suggested!');
                } else {
                    if (onContentUpdate) onContentUpdate(res.data.result, 'content');
                    toast.success('Content improved!');
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'AI service failed');
        } finally {
            setLoading(null);
        }
    };

    const buttons = [
        { id: 'rewrite', label: 'Improve Writing', icon: <RiMagicLine />, color: 'purple' },
        { id: 'grammar', label: 'Fix Grammar', icon: <RiEditLine />, color: 'blue' },
        { id: 'concise', label: 'Make Concise', icon: <RiScissorsLine />, color: 'teal' },
        { id: 'title', label: 'Suggest Title', icon: <HiSparkles />, color: 'amber' },
        { id: 'summarize', label: 'Generate Summary', icon: <HiDocumentText />, color: 'green' },
        { id: 'suggest-tags', label: 'Suggest Tags', icon: <HiTag />, color: 'pink' },
    ];

    return (
        <div className="ai-toolbar">
            <div className="ai-toolbar-header">
                <HiSparkles className="ai-icon" />
                <span>AI Assistant</span>
            </div>
            <div className="ai-toolbar-buttons">
                {buttons.map((btn) => (
                    <button
                        key={btn.id}
                        onClick={() => handleAI(btn.id)}
                        disabled={loading !== null}
                        className={`ai-btn ai-btn-${btn.color} ${loading === btn.id ? 'loading' : ''}`}
                    >
                        {loading === btn.id ? (
                            <span className="ai-spinner" />
                        ) : (
                            btn.icon
                        )}
                        <span>{btn.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AIToolbar;
