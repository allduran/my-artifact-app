var e=`import React, { useState } from 'react';\r
import { \r
  Code2, Copy, Check, Terminal, Cpu, \r
  FileCode, Layers, Cloud, Zap, Smartphone, Box \r
} from 'lucide-react';\r
\r
const BoilerplateGenerator = () => {\r
  const [selectedTech, setSelectedTech] = useState('Dataverse Custom API');\r
  const [copied, setCopied] = useState(false);\r
\r
  const templates = {\r
    'Dataverse Custom API': {\r
      icon: <Zap size={18} />,\r
      lang: 'csharp',\r
      desc: 'Plugin base para respaldar una Custom API en Dataverse',\r
      code: \`using System;\r
using Microsoft.Xrm.Sdk;\r
\r
namespace MyProject.Plugins\r
{\r
    public class CustomApiHandler : IPlugin\r
    {\r
        // Custom APIs ejecutan lógica basada en parámetros de entrada/salida definidos\r
        public void Execute(IServiceProvider serviceProvider)\r
        {\r
            var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));\r
            var serviceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));\r
            var service = serviceFactory.CreateOrganizationService(context.UserId);\r
            var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));\r
\r
            try \r
            {\r
                tracing.Trace("Ejecutando lógica de Custom API...");\r
\r
                // Lógica de negocio aquí...\r
                \r
                context.OutputParameters["MyOutputParameter"] = "Misión Cumplida";\r
            }\r
            catch (Exception ex)\r
            {\r
                throw new InvalidPluginExecutionException(ex.Message);\r
            }\r
        }\r
    }\r
}\`\r
    },\r
    'Azure Func (Dataverse)': {\r
      icon: <Cloud size={18} />,\r
      lang: 'csharp',\r
      desc: 'Función C# (Isolated Process) con conexión a Dataverse',\r
      code: \`using Microsoft.Azure.Functions.Worker;\r
using Microsoft.Extensions.Logging;\r
using Microsoft.PowerPlatform.Dataverse.Client;\r
\r
namespace MyCompany.Functions\r
{\r
    public class DataverseFunction\r
    {\r
        private readonly ServiceClient _serviceClient;\r
\r
        // Se recomienda inyectar el ServiceClient via DI en Program.cs\r
        public DataverseFunction(ServiceClient serviceClient)\r
        {\r
            _serviceClient = serviceClient;\r
        }\r
\r
        [Function("SyncDataverseData")]\r
        public async Task Run([HttpTrigger(AuthorizationLevel.Function, "post")] HttpRequest req)\r
        {\r
            if (_serviceClient.IsReady)\r
            {\r
                // Ejemplo: Conexión exitosa\r
            }\r
        }\r
    }\r
}\`\r
    },\r
    '.NET MAUI Page': {\r
      icon: <Smartphone size={18} />,\r
      lang: 'xml',\r
      desc: 'Estructura XAML y Code-Behind para MAUI Page',\r
      code: \`<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"\r
             x:Class="MyApp.MainPage"\r
             Title="Inicio">\r
    <VerticalStackLayout Padding="30">\r
        <Label Text="Bienvenido a .NET MAUI" />\r
    </VerticalStackLayout>\r
</ContentPage>\r
\r
// MainPage.xaml.cs\r
namespace MyApp;\r
\r
public partial class MainPage : ContentPage\r
{\r
	public MainPage()\r
	{\r
		InitializeComponent();\r
	}\r
}\`\r
    },\r
    'Unity C# (Pro)': {\r
      icon: <Cpu size={18} />,\r
      lang: 'csharp',\r
      desc: 'MonoBehaviour base con Singleton Pattern y asincronía',\r
      code: \`using UnityEngine;\r
using System.Threading.Tasks;\r
\r
public class GameManager : MonoBehaviour\r
{\r
    public static GameManager Instance { get; private set; }\r
\r
    private void Awake() \r
    {\r
        if (Instance != null) { Destroy(gameObject); return; }\r
        Instance = this;\r
        DontDestroyOnLoad(gameObject);\r
    }\r
\r
    public async Task InitializeSystem()\r
    {\r
        await Task.Delay(1000);\r
        Debug.Log("Sistema Inicializado");\r
    }\r
}\`\r
    },\r
    'Blender Python': {\r
      icon: <Box size={18} />,\r
      lang: 'python',\r
      desc: 'Script de automatización de mallas y materiales',\r
      code: \`import bpy\r
\r
def run_script():\r
    # Eliminar objetos existentes\r
    bpy.ops.object.select_all(action='SELECT')\r
    bpy.ops.object.delete()\r
\r
    # Crear nueva primitiva (cubo, esfera, etc.)\r
    bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 0))\r
    \r
    # Acceder al objeto creado y añadir material\r
    obj = bpy.context.active_object\r
    mat = bpy.data.materials.new(name="MaterialBase")\r
    obj.data.materials.append(mat)\r
\r
if __name__ == "__main__":\r
    run_script()\`\r
    }\r
  };\r
\r
  const handleCopy = () => {\r
    navigator.clipboard.writeText(templates[selectedTech].code);\r
    setCopied(true);\r
    setTimeout(() => setCopied(false), 2000);\r
  };\r
\r
  return (\r
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">\r
      \r
      {/* SIDEBAR */}\r
      <div className="w-full md:w-64 bg-slate-50 p-6 border-r border-slate-100 flex flex-col shrink-0">\r
        <div className="flex items-center gap-2 mb-8 p-2 bg-indigo-50 border border-indigo-100 rounded-2xl">\r
          <Terminal size={20} className="text-indigo-600" />\r
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">Boilerplate Gen</span>\r
        </div>\r
        <div className="space-y-1 overflow-y-auto custom-scrollbar-sidebar">\r
          {Object.keys(templates).map((tech) => (\r
            <button\r
              key={tech}\r
              onClick={() => setSelectedTech(tech)}\r
              className={\`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left \${selectedTech === tech ? 'bg-white shadow-sm border border-slate-200 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}\`}\r
            >\r
              {templates[tech].icon}\r
              <span className="text-xs font-bold uppercase tracking-tight">{tech}</span>\r
            </button>\r
          ))}\r
        </div>\r
      </div>\r
\r
      {/* EDITOR */}\r
      <div className="flex-1 p-6 md:p-8 bg-white flex flex-col min-w-0">\r
        <div className="flex items-center justify-between mb-6 gap-4">\r
          <div className="min-w-0">\r
            <h2 className="text-lg font-black text-slate-800 truncate">{selectedTech}</h2>\r
            <p className="text-[11px] text-slate-400 font-medium truncate">{templates[selectedTech].desc}</p>\r
          </div>\r
          <button \r
            onClick={handleCopy}\r
            className={\`shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[10px] transition-all active:scale-95 \${copied ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'}\`}\r
          >\r
            {copied ? <Check size={14} /> : <Copy size={14} />}\r
            {copied ? '¡COPIADO!' : 'COPIAR'}\r
          </button>\r
        </div>\r
\r
        <div className="flex-1 bg-slate-900 rounded-3xl overflow-hidden flex flex-col shadow-inner">\r
          <div className="flex items-center justify-between px-6 py-3 bg-slate-800/50 border-b border-slate-800">\r
            <div className="flex gap-1.5">\r
              <div className="w-2 h-2 rounded-full bg-red-500/20" />\r
              <div className="w-2 h-2 rounded-full bg-amber-500/20" />\r
              <div className="w-2 h-2 rounded-full bg-emerald-500/20" />\r
            </div>\r
            <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">\r
              source_code.{templates[selectedTech].lang === 'csharp' ? 'cs' : templates[selectedTech].lang === 'python' ? 'py' : 'xml'}\r
            </span>\r
          </div>\r
          <div className="p-6 overflow-auto flex-1 font-mono text-[12px] leading-relaxed text-indigo-200/90 custom-scrollbar">\r
            <pre className="whitespace-pre"><code>{templates[selectedTech].code}</code></pre>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  );\r
};\r
\r
export default BoilerplateGenerator;    `;export{e as default};