import { useDropzone } from 'react-dropzone'
import { useCallback } from 'react'
import { Upload, FileCode, X } from 'lucide-react'
import { ACCEPTED_FILE_TYPES } from '../../constants/diagramTypes'

function parseFile(filename, content) {
  const ext = filename.slice(filename.lastIndexOf('.')).toLowerCase()
  // For draw.io / XML return raw, for others return as-is
  return { content, ext, type: ACCEPTED_FILE_TYPES[ext] || 'Unknown' }
}

export default function FileImportZone({ importedFile, onImport, onClear }) {
  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const parsed = parseFile(file.name, e.target.result)
      onImport({ name: file.name, ...parsed })
    }
    reader.readAsText(file)
  }, [onImport])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/*': ['.mmd', '.md', '.puml', '.plantuml', '.xml', '.drawio'],
      'application/json': ['.json'],
    },
    maxFiles: 1,
  })

  if (importedFile) {
    return (
      <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
        <FileCode size={14} className="text-emerald-400 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-emerald-300 truncate">{importedFile.name}</p>
          <p className="text-xs text-emerald-600">{importedFile.type}</p>
        </div>
        <button onClick={onClear} className="text-emerald-600 hover:text-emerald-300 transition-colors">
          <X size={13} />
        </button>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg px-4 py-5 text-center cursor-pointer transition-all ${
        isDragActive
          ? 'border-brand-500 bg-brand-500/10'
          : 'border-slate-700 hover:border-slate-600 hover:bg-slate-800/30'
      }`}
    >
      <input {...getInputProps()} />
      <Upload size={18} className={`mx-auto mb-2 ${isDragActive ? 'text-brand-400' : 'text-slate-600'}`} />
      <p className="text-xs font-medium text-slate-400">
        {isDragActive ? 'Drop to import' : 'Drop a diagram file here'}
      </p>
      <p className="text-xs text-slate-600 mt-1">
        {Object.keys(ACCEPTED_FILE_TYPES).join(', ')}
      </p>
    </div>
  )
}