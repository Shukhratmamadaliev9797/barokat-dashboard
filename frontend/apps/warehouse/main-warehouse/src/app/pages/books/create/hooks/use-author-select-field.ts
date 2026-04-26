import { useToast } from '@frontend-nx2/ui';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  createAuthor,
  deleteAuthorById,
  loadAuthors,
  type AuthorOption,
} from './use-author-select-field.api';

type UseAuthorSelectFieldArgs = {
  t: (key: string) => string;
  initialValue?: string;
};

export function useAuthorSelectField({
  t,
  initialValue,
}: UseAuthorSelectFieldArgs) {
  const toast = useToast();
  const authorWrapRef = useRef<HTMLDivElement | null>(null);
  const [authors, setAuthors] = useState<AuthorOption[]>([]);
  const [selectedAuthor, setSelectedAuthor] = useState('');
  const [showAuthorOptions, setShowAuthorOptions] = useState(false);
  const [hoveredAuthor, setHoveredAuthor] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newAuthorName, setNewAuthorName] = useState('');
  const [newAuthorNameError, setNewAuthorNameError] = useState('');
  const [newAuthorImageUrl, setNewAuthorImageUrl] = useState('');
  const [newAuthorImageFile, setNewAuthorImageFile] = useState<File | null>(
    null,
  );
  const [newAuthorDescription, setNewAuthorDescription] = useState('');
  const filteredAuthors = useMemo(() => {
    const query = selectedAuthor.trim().toLowerCase();
    return query
      ? authors.filter((item) => item.name.toLowerCase().includes(query))
      : authors;
  }, [authors, selectedAuthor]);
  const showAuthorDropdown = showAuthorOptions && filteredAuthors.length > 0;

  useEffect(() => {
    void loadAuthors().then(setAuthors).catch(() => setAuthors([]));
  }, []);

  useEffect(() => {
    setSelectedAuthor((initialValue ?? '').trim());
  }, [initialValue]);

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      if (
        authorWrapRef.current &&
        !authorWrapRef.current.contains(event.target as Node)
      ) {
        setShowAuthorOptions(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  useEffect(
    () => () => {
      if (newAuthorImageUrl) URL.revokeObjectURL(newAuthorImageUrl);
    },
    [newAuthorImageUrl],
  );

  const closeModal = () => {
    setShowModal(false);
    setNewAuthorName('');
    setNewAuthorNameError('');
    setNewAuthorDescription('');
    setNewAuthorImageFile(null);
    if (newAuthorImageUrl) URL.revokeObjectURL(newAuthorImageUrl);
    setNewAuthorImageUrl('');
  };

  const saveAuthor = async () => {
    const trimmedName = newAuthorName.trim();
    if (!trimmedName) {
      setNewAuthorNameError('Muallif nomini kiriting');
      return;
    }
    setNewAuthorNameError('');
    try {
      const created = await createAuthor({
        t,
        name: trimmedName,
        imageFile: newAuthorImageFile,
        description: newAuthorDescription,
      });
      if ('error' in created) return toast.error(created.error);
      const createdId = Number(created.id ?? 0);
      const createdName = created.name;
      setSelectedAuthor(createdName);
      setAuthors((prev) =>
        prev.some(
          (item) =>
            item.name === createdName || (createdId && item.id === createdId),
        )
          ? prev
          : [...prev, { id: createdId || Date.now(), name: createdName }],
      );
      closeModal();
      toast.success("Muallif muvaffaqiyatli qo'shildi");
    } catch {
      toast.error(t('common.error'));
    }
  };

  const deleteAuthor = async (authorId: number, authorName: string) => {
    const deleted = await deleteAuthorById(authorId);
    if (!deleted) return;
    setAuthors((prev) => prev.filter((item) => item.id !== authorId));
    if (selectedAuthor === authorName) setSelectedAuthor('');
  };

  return {
    authorWrapRef,
    authors,
    filteredAuthors,
    showAuthorDropdown,
    selectedAuthor,
    setSelectedAuthor,
    showAuthorOptions,
    setShowAuthorOptions,
    hoveredAuthor,
    setHoveredAuthor,
    showModal,
    setShowModal,
    newAuthorName,
    setNewAuthorName: (value: string) => {
      if (newAuthorNameError) setNewAuthorNameError('');
      setNewAuthorName(value);
    },
    newAuthorNameError,
    newAuthorImageUrl,
    setNewAuthorImageUrl,
    setNewAuthorImageFile,
    newAuthorDescription,
    setNewAuthorDescription,
    closeModal,
    saveAuthor,
    deleteAuthor,
  };
}
