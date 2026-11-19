import toast from 'react-hot-toast';
import { Copy, Trash2 } from 'lucide-react';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { formatResultSummary } from '../../utils/formatters';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { ResultDetails } from '../detector/ResultCard';

export const HistoryDetailModal = ({ entry, onClose, onDelete }) => {
  const { copy } = useCopyToClipboard();

  const handleCopy = async () => {
    const ok = await copy(formatResultSummary(entry, entry.message));
    if (ok) toast.success('Result copied to clipboard');
    else toast.error('Could not copy to clipboard.');
  };

  return (
    <Modal
      isOpen={Boolean(entry)}
      onClose={onClose}
      title="Saved result"
      size="lg"
      footer={
        entry && (
          <>
            <Button
              variant="ghost"
              leftIcon={Trash2}
              className="mr-auto text-red-700 dark:text-red-400"
              onClick={() => onDelete(entry)}
            >
              Delete
            </Button>
            <Button variant="secondary" leftIcon={Copy} onClick={handleCopy}>
              Copy
            </Button>
            <Button onClick={onClose} data-autofocus>
              Close
            </Button>
          </>
        )
      }
    >
      {entry && <ResultDetails result={entry} message={entry.message} />}
    </Modal>
  );
};
