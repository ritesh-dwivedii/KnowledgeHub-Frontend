import { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Highlight from '@tiptap/extension-highlight';
import Underline from '@tiptap/extension-underline';
import {
    HiBold, HiItalic, HiStrikethrough, HiMinus,
    HiListBullet, HiCodeBracket,
} from 'react-icons/hi2';
import { RiUnderline, RiH1, RiH2, RiH3, RiListOrdered2, RiCodeBoxLine, RiMarkPenLine, RiArrowGoBackLine, RiArrowGoForwardLine } from 'react-icons/ri';
import './TipTapEditor.css';

const MenuBar = ({ editor }) => {
    if (!editor) return null;

    const buttons = [
        { icon: <HiBold />, action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive('bold'), title: 'Bold' },
        { icon: <HiItalic />, action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive('italic'), title: 'Italic' },
        { icon: <RiUnderline />, action: () => editor.chain().focus().toggleUnderline().run(), active: editor.isActive('underline'), title: 'Underline' },
        { icon: <HiStrikethrough />, action: () => editor.chain().focus().toggleStrike().run(), active: editor.isActive('strike'), title: 'Strike' },
        { icon: <RiMarkPenLine />, action: () => editor.chain().focus().toggleHighlight().run(), active: editor.isActive('highlight'), title: 'Highlight' },
        { type: 'divider' },
        { icon: <RiH1 />, action: () => editor.chain().focus().toggleHeading({ level: 1 }).run(), active: editor.isActive('heading', { level: 1 }), title: 'H1' },
        { icon: <RiH2 />, action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(), active: editor.isActive('heading', { level: 2 }), title: 'H2' },
        { icon: <RiH3 />, action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(), active: editor.isActive('heading', { level: 3 }), title: 'H3' },
        { type: 'divider' },
        { icon: <HiListBullet />, action: () => editor.chain().focus().toggleBulletList().run(), active: editor.isActive('bulletList'), title: 'Bullet List' },
        { icon: <RiListOrdered2 />, action: () => editor.chain().focus().toggleOrderedList().run(), active: editor.isActive('orderedList'), title: 'Ordered List' },
        { icon: <HiCodeBracket />, action: () => editor.chain().focus().toggleCode().run(), active: editor.isActive('code'), title: 'Inline Code' },
        { icon: <RiCodeBoxLine />, action: () => editor.chain().focus().toggleCodeBlock().run(), active: editor.isActive('codeBlock'), title: 'Code Block' },
        { icon: <HiMinus />, action: () => editor.chain().focus().setHorizontalRule().run(), title: 'Divider' },
        { type: 'divider' },
        { icon: <RiArrowGoBackLine />, action: () => editor.chain().focus().undo().run(), title: 'Undo' },
        { icon: <RiArrowGoForwardLine />, action: () => editor.chain().focus().redo().run(), title: 'Redo' },
    ];

    return (
        <div className="editor-menubar">
            {buttons.map((btn, i) =>
                btn.type === 'divider' ? (
                    <div key={i} className="menubar-divider" />
                ) : (
                    <button
                        key={i}
                        onClick={btn.action}
                        className={`menubar-btn ${btn.active ? 'is-active' : ''}`}
                        title={btn.title}
                        type="button"
                    >
                        {btn.icon}
                    </button>
                )
            )}
        </div>
    );
};

const TipTapEditor = ({ content = '', onChange, placeholder = 'Start writing your article...' }) => {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({ history: true }),
            Placeholder.configure({ placeholder }),
            Highlight,
            Underline.configure({ HTMLAttributes: {} }),
        ],
        content,
        onUpdate: ({ editor }) => {
            if (onChange) onChange(editor.getHTML());
        },
    });

    // Sync content prop changes (e.g. from AI updates) into the editor
    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    return (
        <div className="tiptap-editor">
            <MenuBar editor={editor} />
            <EditorContent editor={editor} className="editor-content" />
        </div>
    );
};

export default TipTapEditor;

