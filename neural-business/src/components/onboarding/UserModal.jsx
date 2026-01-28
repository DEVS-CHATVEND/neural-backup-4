import { useState } from 'react';
import iconArrowBack from '../../assets/icons/arrow-back.svg';
import iconTrash from '../../assets/icons/trash.svg';

// Ícone de check inline
const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// Ícone de chevron right inline
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const mockModules = [
  { id: 1, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: true },
  { id: 2, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 3, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 4, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 5, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 6, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 7, title: 'Título do módulo', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
];

// Lista de módulos disponíveis para permissões
const availableModules = [
  { id: 'multi-chat', name: 'Multi chat', available: true },
];

const unavailableModules = [
  { id: 'agente-virtual', name: 'Agente virtual', available: false },
  { id: 'campanhas', name: 'Campanhas', available: false },
  { id: 'contatos', name: 'Contatos', available: false },
  { id: 'neural-sales', name: 'Neural Sales', available: false },
  { id: 'calendario', name: 'Calendário', available: false },
  { id: 'dashboard', name: 'Dashboard', available: false },
  { id: 'gerencial', name: 'Gerencial', available: false },
];

// Permissões gerais mockadas
const mockGeneralPermissions = [
  { id: 1, title: 'Título da permissão', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: true },
  { id: 2, title: 'Título da permissão', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 3, title: 'Título da permissão', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
  { id: 4, title: 'Título da permissão', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit Lorem ipsum dolor sit amet, consectetur adipiscing elit..', enabled: false },
];

// Ferramentas CRUD mockadas
const mockCrudTools = [
  { id: 1, name: 'Nome da ferramenta', create: true, read: true, update: true, delete: true },
  { id: 2, name: 'Nome da ferramenta', create: true, read: false, update: true, delete: true },
  { id: 3, name: 'Nome da ferramenta', create: true, read: false, update: true, delete: true },
  { id: 4, name: 'Nome da ferramenta', create: false, read: true, update: true, delete: true },
];

// Conexões mockadas
const mockConnections = [
  { id: 1, name: 'Nome da conexão', status: 'connected', description: 'Usuário habilitado.', enabled: true },
  { id: 2, name: 'Nome da conexão', status: 'connected', description: 'Usuário habilitado.', enabled: true },
  { id: 3, name: 'Nome da conexão', status: 'connected', description: 'Usuário desabilitado.', enabled: false },
  { id: 4, name: 'Nome da conexão', status: 'disconnected', description: 'Usuário desabilitado.', enabled: false },
  { id: 5, name: 'Nome da conexão', status: 'disconnected', description: 'Usuário desabilitado.', enabled: false },
];

// Ícone de WiFi conectado
const WifiConnectedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 15.5C10.8284 15.5 11.5 14.8284 11.5 14C11.5 13.1716 10.8284 12.5 10 12.5C9.17157 12.5 8.5 13.1716 8.5 14C8.5 14.8284 9.17157 15.5 10 15.5Z" fill="#12B76A"/>
    <path d="M16.5 8.5C14.5 6.5 12.5 5.5 10 5.5C7.5 5.5 5.5 6.5 3.5 8.5" stroke="#12B76A" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 11C12.5 9.5 11.5 9 10 9C8.5 9 7.5 9.5 6 11" stroke="#12B76A" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Ícone de WiFi desconectado
const WifiDisconnectedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 15.5C10.8284 15.5 11.5 14.8284 11.5 14C11.5 13.1716 10.8284 12.5 10 12.5C9.17157 12.5 8.5 13.1716 8.5 14C8.5 14.8284 9.17157 15.5 10 15.5Z" fill="#9f9ea0"/>
    <path d="M16.5 8.5C14.5 6.5 12.5 5.5 10 5.5C7.5 5.5 5.5 6.5 3.5 8.5" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 11C12.5 9.5 11.5 9 10 9C8.5 9 7.5 9.5 6 11" stroke="#9f9ea0" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// Ícone de busca
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <path d="M21 21l-4.35-4.35"/>
  </svg>
);

// Componente Badge para filtros
const FilterBadge = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-[8px] py-[2px] rounded-[6px] text-[12px] font-medium leading-[18px] text-[#fcfcfc] border cursor-pointer transition-colors ${
      active
        ? 'bg-[#26252a] border-[#3e3d41]'
        : 'bg-[#0e0d12] border-[#3e3d41]'
    }`}
  >
    {label}
  </button>
);

// Componente para linha de conexão
const ConnectionRow = ({ connection, onToggle, isLast }) => (
  <div className={`flex items-center justify-between px-[20px] py-[10px] ${!isLast ? 'border-b border-[#3e3d41]' : ''}`}>
    <div className="flex items-center gap-[10px] w-[615px]">
      {connection.status === 'connected' ? <WifiConnectedIcon /> : <WifiDisconnectedIcon />}
      <div className="flex flex-col">
        <div className="flex items-end gap-[5px]">
          <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
            {connection.name}
          </span>
          <span className={`px-[8px] py-[2px] rounded-[6px] text-[12px] font-medium leading-[18px] border ${
            connection.status === 'connected'
              ? 'bg-[rgba(5,79,49,0.2)] border-[#027a48] text-[#fcfcfc]'
              : 'bg-[#0e0d12] border-[#3e3d41] text-[#fcfcfc]'
          }`}>
            {connection.status === 'connected' ? 'Conectado' : 'Desconetado'}
          </span>
        </div>
        <span className="text-[#9f9ea0] text-[12px] font-normal leading-[18px]">
          {connection.description}
        </span>
      </div>
    </div>
    <button
      onClick={() => onToggle(connection.id)}
      className={`relative w-[36px] h-[20px] rounded-full transition-colors cursor-pointer border ${
        connection.enabled
          ? 'bg-[#6a5acd] border-[rgba(92,78,178,0.85)]'
          : 'bg-[#26252a] border-[#565659]'
      }`}
    >
      <div
        className={`absolute top-[2px] w-[16px] h-[16px] rounded-full bg-white transition-transform ${
          connection.enabled ? 'left-[18px]' : 'left-[2px]'
        }`}
      />
    </button>
  </div>
);

// Componente Checkbox customizado
const Checkbox = ({ checked, onChange, label }) => (
  <label className="flex items-center gap-[8px] cursor-pointer w-[82px]">
    <button
      onClick={onChange}
      className={`w-[16px] h-[16px] rounded-[4px] flex items-center justify-center border cursor-pointer transition-colors ${
        checked
          ? 'bg-[#6a5acd] border-[#6a5acd]'
          : 'bg-[#26252a] border-[#3e3d41]'
      }`}
    >
      {checked && <CheckIcon />}
    </button>
    <span className={`text-[14px] leading-[20px] ${checked ? 'text-[#fcfcfc]' : 'text-[#9f9ea0]'}`}>
      {label}
    </span>
  </label>
);

// Componente para item de módulo na sidebar
const ModuleButton = ({ name, available, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-[14px] py-[8px] rounded-[8px] cursor-pointer border-none transition-colors ${
      selected
        ? 'bg-[#6a5acd] text-[#fcfcfc]'
        : available
          ? 'bg-[#6a5acd] text-[#fcfcfc]'
          : 'bg-[#565659] text-[#26252a]'
    }`}
  >
    <span className="text-[14px] font-semibold leading-[20px]">{name}</span>
    <ChevronRightIcon />
  </button>
);

// Componente para linha de permissão geral
const PermissionRow = ({ permission, onToggle }) => (
  <div className="flex items-center justify-between py-[10px] border-b border-[#3e3d41]">
    <div className="flex flex-col">
      <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
        {permission.title}
      </span>
      <span className="text-[#9f9ea0] text-[12px] font-normal leading-[18px] max-w-[380px]">
        {permission.description}
      </span>
    </div>
    <button
      onClick={() => onToggle(permission.id)}
      className={`relative w-[36px] h-[20px] rounded-full transition-colors cursor-pointer border ${
        permission.enabled
          ? 'bg-[#6a5acd] border-[rgba(92,78,178,0.85)]'
          : 'bg-[#26252a] border-[#565659]'
      }`}
    >
      <div
        className={`absolute top-[2px] w-[16px] h-[16px] rounded-full bg-white transition-transform ${
          permission.enabled ? 'left-[18px]' : 'left-[2px]'
        }`}
      />
    </button>
  </div>
);

// Componente para linha de ferramenta CRUD
const CrudToolRow = ({ tool, onToggle, isLast }) => (
  <div className={`flex items-center justify-between px-[20px] py-[10px] ${!isLast ? 'border-b border-[#3e3d41]' : ''}`}>
    <span className="text-[#fcfcfc] text-[14px] font-normal leading-[20px]">
      {tool.name}
    </span>
    <div className="flex items-center gap-[15px]">
      <Checkbox
        checked={tool.create}
        onChange={() => onToggle(tool.id, 'create')}
        label="Criar"
      />
      <Checkbox
        checked={tool.read}
        onChange={() => onToggle(tool.id, 'read')}
        label="Ler"
      />
      <Checkbox
        checked={tool.update}
        onChange={() => onToggle(tool.id, 'update')}
        label="Atualizar"
      />
      <Checkbox
        checked={tool.delete}
        onChange={() => onToggle(tool.id, 'delete')}
        label="Deletar"
      />
    </div>
  </div>
);

const Toggle = ({ enabled, onChange }) => (
  <button
    onClick={onChange}
    className={`relative w-[44px] h-[24px] rounded-full transition-colors cursor-pointer border-none ${
      enabled ? 'bg-[#6a5acd]' : 'bg-[#3e3d41]'
    }`}
  >
    <div
      className={`absolute top-[2px] w-[20px] h-[20px] rounded-full bg-white transition-transform ${
        enabled ? 'left-[22px]' : 'left-[2px]'
      }`}
    />
  </button>
);

const ModuleRow = ({ module, onToggle }) => (
  <div className="flex items-center justify-between py-[15px] border-b border-[#3e3d41] last:border-b-0">
    <div className="flex flex-col gap-[2px] flex-1 pr-[20px]">
      <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">
        {module.title}
      </span>
      <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
        {module.description}
      </span>
    </div>
    <Toggle enabled={module.enabled} onChange={() => onToggle(module.id)} />
  </div>
);

const Tab = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`pb-[10px] text-[14px] font-medium leading-[20px] cursor-pointer bg-transparent border-none ${
      active
        ? 'text-[#fcfcfc] border-b-2 border-[#6a5acd]'
        : 'text-[#9f9ea0] hover:text-[#fcfcfc]'
    } transition-colors`}
  >
    {label}
  </button>
);

const InputField = ({ label, value, onChange, placeholder }) => (
  <div className="flex flex-col gap-[6px] w-full">
    <label className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
      {label}
    </label>
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-[14px] py-[10px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-normal leading-[20px] outline-none focus:border-[#6a5acd] transition-colors placeholder:text-[#9f9ea0]"
    />
  </div>
);

export const UserModal = ({ user, onBack, onSave }) => {
  const [activeTab, setActiveTab] = useState('modules');
  const [modules, setModules] = useState(mockModules);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'Nome do Usuário',
    email: user?.email || 'exemploemail@gmail.com',
    cpf: user?.cpf || '000.000.000-00',
  });

  // Estados para gerenciamento de permissões
  const [selectedModule, setSelectedModule] = useState('multi-chat');
  const [generalPermissions, setGeneralPermissions] = useState(mockGeneralPermissions);
  const [crudTools, setCrudTools] = useState(mockCrudTools);

  // Estados para gerenciamento de conexões
  const [connections, setConnections] = useState(mockConnections);
  const [connectionFilter, setConnectionFilter] = useState('all');
  const [connectionSearch, setConnectionSearch] = useState('');

  const handleToggleModule = (moduleId) => {
    setModules(modules.map(m =>
      m.id === moduleId ? { ...m, enabled: !m.enabled } : m
    ));
  };

  const handleToggleGeneralPermission = (permissionId) => {
    setGeneralPermissions(generalPermissions.map(p =>
      p.id === permissionId ? { ...p, enabled: !p.enabled } : p
    ));
  };

  const handleToggleCrud = (toolId, field) => {
    setCrudTools(crudTools.map(t =>
      t.id === toolId ? { ...t, [field]: !t[field] } : t
    ));
  };

  const handleEnableAll = () => {
    setCrudTools(crudTools.map(t => ({
      ...t,
      create: true,
      read: true,
      update: true,
      delete: true,
    })));
  };

  const handleDisableAll = () => {
    setCrudTools(crudTools.map(t => ({
      ...t,
      create: false,
      read: false,
      update: false,
      delete: false,
    })));
  };

  // Handlers para conexões
  const handleToggleConnection = (connectionId) => {
    setConnections(connections.map(c =>
      c.id === connectionId ? { ...c, enabled: !c.enabled } : c
    ));
  };

  const handleEnableAllConnections = () => {
    setConnections(connections.map(c => ({ ...c, enabled: true })));
  };

  const handleDisableAllConnections = () => {
    setConnections(connections.map(c => ({ ...c, enabled: false })));
  };

  // Filtrar conexões
  const filteredConnections = connections.filter(c => {
    const matchesFilter = connectionFilter === 'all' ||
      (connectionFilter === 'connected' && c.status === 'connected') ||
      (connectionFilter === 'disconnected' && c.status === 'disconnected');
    const matchesSearch = c.name.toLowerCase().includes(connectionSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const connectedCount = connections.filter(c => c.status === 'connected').length;
  const disconnectedCount = connections.filter(c => c.status === 'disconnected').length;

  const handleDelete = () => {
    console.log('Delete user:', user.id);
  };

  const handleEditInfo = () => {
    setIsEditing(true);
  };

  const handleInputChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSave = () => {
    onSave && onSave({ ...user, ...formData, modules });
  };

  // Modo de edição - mostra inputs igual ao CreateUserModal
  if (isEditing) {
    return (
      <div className="flex flex-col gap-[20px] w-full">
        {/* Header com botões */}
        <div className="flex items-center justify-end gap-[10px] w-full">
          <button
            onClick={() => setIsEditing(false)}
            className="px-[14px] py-[8px] bg-[#26252a] rounded-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors border-none text-[#fcfcfc] text-[14px] font-medium leading-[20px]"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none text-[#fcfcfc] text-[14px] font-semibold leading-[20px]"
          >
            Salvar usuário
          </button>
        </div>

        {/* Form do usuário */}
        <div className="flex flex-col gap-[15px] w-full">
          {/* Avatar + Nome */}
          <div className="flex items-start gap-[15px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#c7b9da] flex items-center justify-center text-[16px] font-semibold text-[#0e0d12] flex-shrink-0">
              NU
            </div>
            <div className="flex-1">
              <InputField
                label="Nome do usuário"
                value={formData.name}
                onChange={handleInputChange('name')}
                placeholder="Nome do usuário"
              />
            </div>
          </div>

          {/* Email */}
          <InputField
            label="Email do usuário"
            value={formData.email}
            onChange={handleInputChange('email')}
            placeholder="Email do usuário"
          />

          {/* CPF */}
          <InputField
            label="CPF do usuário"
            value={formData.cpf}
            onChange={handleInputChange('cpf')}
            placeholder="000.000.000-00"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-[30px] border-b border-[#3e3d41]">
          <Tab
            label="Acesso aos módulos"
            active={activeTab === 'modules'}
            onClick={() => setActiveTab('modules')}
          />
          <Tab
            label="Gerenciamento de permissões"
            active={activeTab === 'permissions'}
            onClick={() => setActiveTab('permissions')}
          />
          <Tab
            label="Gerenciar conexões"
            active={activeTab === 'connections'}
            onClick={() => setActiveTab('connections')}
          />
        </div>

        {/* Tab Content */}
        <div className="flex flex-col w-full">
          {activeTab === 'modules' && (
            <div className="flex flex-col">
              {modules.map((module) => (
                <ModuleRow
                  key={module.id}
                  module={module}
                  onToggle={handleToggleModule}
                />
              ))}
            </div>
          )}
          {activeTab === 'permissions' && (
            <div className="flex gap-[20px] w-full">
              {/* Sidebar de módulos */}
              <div className="flex flex-col gap-[10px] w-[177px] flex-shrink-0">
                <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px]">
                  Módulos disponíveis
                </span>
                {availableModules.map((mod) => (
                  <ModuleButton
                    key={mod.id}
                    name={mod.name}
                    available={mod.available}
                    selected={selectedModule === mod.id}
                    onClick={() => setSelectedModule(mod.id)}
                  />
                ))}
                <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px] mt-[5px]">
                  Módulos indisponíveis
                </span>
                {unavailableModules.map((mod) => (
                  <ModuleButton
                    key={mod.id}
                    name={mod.name}
                    available={mod.available}
                    selected={selectedModule === mod.id}
                    onClick={() => setSelectedModule(mod.id)}
                  />
                ))}
              </div>

              {/* Área de permissões */}
              <div className="flex flex-col gap-[10px] flex-1 overflow-hidden p-[15px]">
                {/* Permissões gerais */}
                <PermissionRow
                  permission={generalPermissions[0]}
                  onToggle={handleToggleGeneralPermission}
                />

                <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px]">
                  Permissões gerais
                </span>
                {generalPermissions.slice(1).map((permission) => (
                  <PermissionRow
                    key={permission.id}
                    permission={permission}
                    onToggle={handleToggleGeneralPermission}
                  />
                ))}

                {/* Permissões Avançadas (CRUD) */}
                <div className="flex items-center justify-between w-full mt-[10px]">
                  <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px]">
                    Permissões Avançadas (CRUD)
                  </span>
                  <div className="flex items-center gap-[15px]">
                    <button
                      onClick={handleEnableAll}
                      className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                    >
                      Habilitar tudo
                    </button>
                    <button
                      onClick={handleDisableAll}
                      className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                    >
                      Desabilitar tudo
                    </button>
                  </div>
                </div>

                {/* Tabela CRUD */}
                <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
                  {/* Header da tabela */}
                  <div className="bg-[#26252a] px-[20px] py-[10px] flex items-center justify-between">
                    <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[132px]">
                      Ferramenta
                    </span>
                    <div className="flex items-center gap-[15px]">
                      <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Criar</span>
                      <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Ler</span>
                      <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Atualizar</span>
                      <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Deletar</span>
                    </div>
                  </div>
                  {/* Linhas da tabela */}
                  <div className="flex flex-col gap-[5px] p-[5px]">
                    {crudTools.map((tool, index) => (
                      <CrudToolRow
                        key={tool.id}
                        tool={tool}
                        onToggle={handleToggleCrud}
                        isLast={index === crudTools.length - 1}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'connections' && (
            <div className="flex flex-col gap-[14px] w-full">
              {/* Filtros e botões */}
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-[14px]">
                  <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">Filtrar por</span>
                  <div className="flex items-center gap-[5px]">
                    <FilterBadge label="Todos" active={connectionFilter === 'all'} onClick={() => setConnectionFilter('all')} />
                    <FilterBadge label={`Conectados (${connectedCount})`} active={connectionFilter === 'connected'} onClick={() => setConnectionFilter('connected')} />
                    <FilterBadge label={`Desconectados (${disconnectedCount})`} active={connectionFilter === 'disconnected'} onClick={() => setConnectionFilter('disconnected')} />
                  </div>
                </div>
                <div className="flex items-center gap-[15px]">
                  <button
                    onClick={handleEnableAllConnections}
                    className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                  >
                    Habilitar tudo
                  </button>
                  <button
                    onClick={handleDisableAllConnections}
                    className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                  >
                    Desabilitar tudo
                  </button>
                </div>
              </div>

              {/* Campo de busca */}
              <div className="flex items-center gap-[10px] px-[15px] py-[9px] bg-[#0e0d12] border-2 border-[#6a5acd] rounded-[8px] w-full">
                <SearchIcon />
                <input
                  type="text"
                  value={connectionSearch}
                  onChange={(e) => setConnectionSearch(e.target.value)}
                  placeholder="Pesquisar..."
                  className="bg-transparent border-none outline-none text-[14px] font-medium text-[rgba(255,255,255,0.6)] w-full placeholder:text-[rgba(255,255,255,0.6)]"
                />
              </div>

              {/* Tabela de conexões */}
              <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
                {/* Header da tabela */}
                <div className="bg-[#26252a] px-[20px] py-[10px] flex items-center justify-between">
                  <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[132px]">
                    Conexão
                  </span>
                  <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
                    Status
                  </span>
                </div>
                {/* Linhas da tabela */}
                <div className="flex flex-col gap-[10px] p-[5px]">
                  {filteredConnections.map((connection, index) => (
                    <ConnectionRow
                      key={connection.id}
                      connection={connection}
                      onToggle={handleToggleConnection}
                      isLast={index === filteredConnections.length - 1}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Modo de visualização
  return (
    <div className="flex flex-col gap-[20px] w-full">
      {/* Header com botões */}
      <div className="flex items-center justify-between w-full">
        <button
          onClick={onBack}
          className="flex items-center gap-[8px] px-[14px] py-[8px] bg-[#26252a] rounded-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors border-none"
        >
          <img src={iconArrowBack} alt="" className="w-[20px] h-[20px] brightness-0 invert" style={{ transform: 'scaleX(1)' }} />
          <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">Voltar</span>
        </button>
        <button
          onClick={handleSave}
          className="px-[14px] py-[8px] bg-[#6a5acd] rounded-[8px] cursor-pointer hover:bg-[#7b6bd8] transition-colors border-none text-[#fcfcfc] text-[14px] font-semibold leading-[20px]"
        >
          Salvar alterações
        </button>
      </div>

      {/* Info do usuário */}
      <div className="flex flex-col gap-[15px] w-full">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-[15px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#c7b9da] flex items-center justify-center text-[16px] font-semibold text-[#0e0d12]">
              NU
            </div>
            <div className="flex flex-col">
              <span className="text-[#fcfcfc] text-[16px] font-semibold leading-[24px]">
                {formData.name}
              </span>
              <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
                {formData.email}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-[10px]">
            <button
              onClick={handleDelete}
              className="flex items-center gap-[8px] px-[14px] py-[8px] bg-transparent cursor-pointer hover:bg-[rgba(122,39,26,0.1)] transition-colors border-none"
            >
              <img src={iconTrash} alt="" className="w-[20px] h-[20px]" style={{ filter: 'invert(36%) sepia(93%) saturate(1039%) hue-rotate(331deg) brightness(94%) contrast(97%)' }} />
              <span className="text-[#f04438] text-[14px] font-medium leading-[20px]">Excluir</span>
            </button>
            <button
              onClick={handleEditInfo}
              className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] cursor-pointer hover:bg-[#3e3d41] transition-colors text-[#fcfcfc] text-[14px] font-medium leading-[20px]"
            >
              Editar informações
            </button>
          </div>
        </div>

        {/* CPF e Data */}
        <div className="flex items-center gap-[40px]">
          <div className="flex flex-col">
            <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">CPF</span>
            <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
              {formData.cpf}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[#fcfcfc] text-[14px] font-semibold leading-[20px]">Data de cadastro</span>
            <span className="text-[#9f9ea0] text-[14px] font-normal leading-[20px]">
              {user?.date || '21 set. 2025'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-[30px] border-b border-[#3e3d41]">
        <Tab
          label="Acesso aos módulos"
          active={activeTab === 'modules'}
          onClick={() => setActiveTab('modules')}
        />
        <Tab
          label="Gerenciamento de permissões"
          active={activeTab === 'permissions'}
          onClick={() => setActiveTab('permissions')}
        />
        <Tab
          label="Gerenciar conexões"
          active={activeTab === 'connections'}
          onClick={() => setActiveTab('connections')}
        />
      </div>

      {/* Tab Content */}
      <div className="flex flex-col w-full">
        {activeTab === 'modules' && (
          <div className="flex flex-col">
            {modules.map((module) => (
              <ModuleRow
                key={module.id}
                module={module}
                onToggle={handleToggleModule}
              />
            ))}
          </div>
        )}
        {activeTab === 'permissions' && (
          <div className="flex gap-[20px] w-full">
            {/* Sidebar de módulos */}
            <div className="flex flex-col gap-[10px] w-[177px] flex-shrink-0">
              <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px]">
                Módulos disponíveis
              </span>
              {availableModules.map((mod) => (
                <ModuleButton
                  key={mod.id}
                  name={mod.name}
                  available={mod.available}
                  selected={selectedModule === mod.id}
                  onClick={() => setSelectedModule(mod.id)}
                />
              ))}
              <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px] mt-[5px]">
                Módulos indisponíveis
              </span>
              {unavailableModules.map((mod) => (
                <ModuleButton
                  key={mod.id}
                  name={mod.name}
                  available={mod.available}
                  selected={selectedModule === mod.id}
                  onClick={() => setSelectedModule(mod.id)}
                />
              ))}
            </div>

            {/* Área de permissões */}
            <div className="flex flex-col gap-[10px] flex-1 overflow-hidden p-[15px]">
              {/* Permissões gerais */}
              <PermissionRow
                permission={generalPermissions[0]}
                onToggle={handleToggleGeneralPermission}
              />

              <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px]">
                Permissões gerais
              </span>
              {generalPermissions.slice(1).map((permission) => (
                <PermissionRow
                  key={permission.id}
                  permission={permission}
                  onToggle={handleToggleGeneralPermission}
                />
              ))}

              {/* Permissões Avançadas (CRUD) */}
              <div className="flex items-center justify-between w-full mt-[10px]">
                <span className="text-[#9f9ea0] text-[12px] font-semibold leading-[18px]">
                  Permissões Avançadas (CRUD)
                </span>
                <div className="flex items-center gap-[15px]">
                  <button
                    onClick={handleEnableAll}
                    className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                  >
                    Habilitar tudo
                  </button>
                  <button
                    onClick={handleDisableAll}
                    className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                  >
                    Desabilitar tudo
                  </button>
                </div>
              </div>

              {/* Tabela CRUD */}
              <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
                {/* Header da tabela */}
                <div className="bg-[#26252a] px-[20px] py-[10px] flex items-center justify-between">
                  <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[132px]">
                    Ferramenta
                  </span>
                  <div className="flex items-center gap-[15px]">
                    <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Criar</span>
                    <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Ler</span>
                    <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Atualizar</span>
                    <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[82px]">Deletar</span>
                  </div>
                </div>
                {/* Linhas da tabela */}
                <div className="flex flex-col gap-[5px] p-[5px]">
                  {crudTools.map((tool, index) => (
                    <CrudToolRow
                      key={tool.id}
                      tool={tool}
                      onToggle={handleToggleCrud}
                      isLast={index === crudTools.length - 1}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'connections' && (
          <div className="flex flex-col gap-[14px] w-full">
            {/* Filtros e botões */}
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-[14px]">
                <span className="text-[#9f9ea0] text-[12px] font-medium leading-[18px]">Filtrar por</span>
                <div className="flex items-center gap-[5px]">
                  <FilterBadge label="Todos" active={connectionFilter === 'all'} onClick={() => setConnectionFilter('all')} />
                  <FilterBadge label={`Conectados (${connectedCount})`} active={connectionFilter === 'connected'} onClick={() => setConnectionFilter('connected')} />
                  <FilterBadge label={`Desconectados (${disconnectedCount})`} active={connectionFilter === 'disconnected'} onClick={() => setConnectionFilter('disconnected')} />
                </div>
              </div>
              <div className="flex items-center gap-[15px]">
                <button
                  onClick={handleEnableAllConnections}
                  className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                >
                  Habilitar tudo
                </button>
                <button
                  onClick={handleDisableAllConnections}
                  className="px-[14px] py-[8px] bg-[#26252a] border border-[#3e3d41] rounded-[8px] text-[#fcfcfc] text-[14px] font-semibold leading-[20px] cursor-pointer hover:bg-[#3e3d41] transition-colors"
                >
                  Desabilitar tudo
                </button>
              </div>
            </div>

            {/* Campo de busca */}
            <div className="flex items-center gap-[10px] px-[15px] py-[9px] bg-[#0e0d12] border-2 border-[#6a5acd] rounded-[8px] w-full">
              <SearchIcon />
              <input
                type="text"
                value={connectionSearch}
                onChange={(e) => setConnectionSearch(e.target.value)}
                placeholder="Pesquisar..."
                className="bg-transparent border-none outline-none text-[14px] font-medium text-[rgba(255,255,255,0.6)] w-full placeholder:text-[rgba(255,255,255,0.6)]"
              />
            </div>

            {/* Tabela de conexões */}
            <div className="border border-[#3e3d41] rounded-[8px] overflow-hidden w-full">
              {/* Header da tabela */}
              <div className="bg-[#26252a] px-[20px] py-[10px] flex items-center justify-between">
                <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px] w-[132px]">
                  Conexão
                </span>
                <span className="text-[#fcfcfc] text-[14px] font-medium leading-[20px]">
                  Status
                </span>
              </div>
              {/* Linhas da tabela */}
              <div className="flex flex-col gap-[10px] p-[5px]">
                {filteredConnections.map((connection, index) => (
                  <ConnectionRow
                    key={connection.id}
                    connection={connection}
                    onToggle={handleToggleConnection}
                    isLast={index === filteredConnections.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserModal;
