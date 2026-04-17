import React, { useState } from 'react';
import { 
  Code2, Copy, Check, Terminal, Cpu, 
  FileCode, Layers, Cloud, Zap, Smartphone, Box 
} from 'lucide-react';

const BoilerplateGenerator = () => {
  const [selectedTech, setSelectedTech] = useState('Dataverse Custom API');
  const [copied, setCopied] = useState(false);

  const templates = {
    'Dataverse Custom API': {
      icon: <Zap size={18} />,
      lang: 'csharp',
      desc: 'Plugin base para respaldar una Custom API en Dataverse',
      code: `using System;
using Microsoft.Xrm.Sdk;

namespace MyProject.Plugins
{
    public class CustomApiHandler : IPlugin
    {
        // Custom APIs ejecutan lógica basada en parámetros de entrada/salida definidos
        public void Execute(IServiceProvider serviceProvider)
        {
            var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            var serviceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            var service = serviceFactory.CreateOrganizationService(context.UserId);
            var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));

            try 
            {
                tracing.Trace("Ejecutando lógica de Custom API...");

                // Lógica de negocio aquí...
                
                context.OutputParameters["MyOutputParameter"] = "Misión Cumplida";
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(ex.Message);
            }
        }
    }
}`
    },
    'Azure Func (Dataverse)': {
      icon: <Cloud size={18} />,
      lang: 'csharp',
      desc: 'Función C# (Isolated Process) con conexión a Dataverse',
      code: `using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;
using Microsoft.PowerPlatform.Dataverse.Client;

namespace MyCompany.Functions
{
    public class DataverseFunction
    {
        private readonly ServiceClient _serviceClient;

        // Se recomienda inyectar el ServiceClient via DI en Program.cs
        public DataverseFunction(ServiceClient serviceClient)
        {
            _serviceClient = serviceClient;
        }

        [Function("SyncDataverseData")]
        public async Task Run([HttpTrigger(AuthorizationLevel.Function, "post")] HttpRequest req)
        {
            if (_serviceClient.IsReady)
            {
                // Ejemplo: Conexión exitosa
            }
        }
    }
}`
    },
    '.NET MAUI Page': {
      icon: <Smartphone size={18} />,
      lang: 'xml',
      desc: 'Estructura XAML y Code-Behind para MAUI Page',
      code: `<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             x:Class="MyApp.MainPage"
             Title="Inicio">
    <VerticalStackLayout Padding="30">
        <Label Text="Bienvenido a .NET MAUI" />
    </VerticalStackLayout>
</ContentPage>

// MainPage.xaml.cs
namespace MyApp;

public partial class MainPage : ContentPage
{
	public MainPage()
	{
		InitializeComponent();
	}
}`
    },
    'Unity C# (Pro)': {
      icon: <Cpu size={18} />,
      lang: 'csharp',
      desc: 'MonoBehaviour base con Singleton Pattern y asincronía',
      code: `using UnityEngine;
using System.Threading.Tasks;

public class GameManager : MonoBehaviour
{
    public static GameManager Instance { get; private set; }

    private void Awake() 
    {
        if (Instance != null) { Destroy(gameObject); return; }
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    public async Task InitializeSystem()
    {
        await Task.Delay(1000);
        Debug.Log("Sistema Inicializado");
    }
}`
    },
    'Blender Python': {
      icon: <Box size={18} />,
      lang: 'python',
      desc: 'Script de automatización de mallas y materiales',
      code: `import bpy

def run_script():
    # Eliminar objetos existentes
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete()

    # Crear nueva primitiva (cubo, esfera, etc.)
    bpy.ops.mesh.primitive_cube_add(size=2, location=(0, 0, 0))
    
    # Acceder al objeto creado y añadir material
    obj = bpy.context.active_object
    mat = bpy.data.materials.new(name="MaterialBase")
    obj.data.materials.append(mat)

if __name__ == "__main__":
    run_script()`
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(templates[selectedTech].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
      
      {/* SIDEBAR */}
      <div className="w-full md:w-64 bg-slate-50 p-6 border-r border-slate-100 flex flex-col shrink-0">
        <div className="flex items-center gap-2 mb-8 p-2 bg-indigo-50 border border-indigo-100 rounded-2xl">
          <Terminal size={20} className="text-indigo-600" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">Boilerplate Gen</span>
        </div>
        <div className="space-y-1 overflow-y-auto custom-scrollbar-sidebar">
          {Object.keys(templates).map((tech) => (
            <button
              key={tech}
              onClick={() => setSelectedTech(tech)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${selectedTech === tech ? 'bg-white shadow-sm border border-slate-200 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              {templates[tech].icon}
              <span className="text-xs font-bold uppercase tracking-tight">{tech}</span>
            </button>
          ))}
        </div>
      </div>

      {/* EDITOR */}
      <div className="flex-1 p-6 md:p-8 bg-white flex flex-col min-w-0">
        <div className="flex items-center justify-between mb-6 gap-4">
          <div className="min-w-0">
            <h2 className="text-lg font-black text-slate-800 truncate">{selectedTech}</h2>
            <p className="text-[11px] text-slate-400 font-medium truncate">{templates[selectedTech].desc}</p>
          </div>
          <button 
            onClick={handleCopy}
            className={`shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[10px] transition-all active:scale-95 ${copied ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'}`}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? '¡COPIADO!' : 'COPIAR'}
          </button>
        </div>

        <div className="flex-1 bg-slate-900 rounded-3xl overflow-hidden flex flex-col shadow-inner">
          <div className="flex items-center justify-between px-6 py-3 bg-slate-800/50 border-b border-slate-800">
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500/20" />
              <div className="w-2 h-2 rounded-full bg-amber-500/20" />
              <div className="w-2 h-2 rounded-full bg-emerald-500/20" />
            </div>
            <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">
              source_code.{templates[selectedTech].lang === 'csharp' ? 'cs' : templates[selectedTech].lang === 'python' ? 'py' : 'xml'}
            </span>
          </div>
          <div className="p-6 overflow-auto flex-1 font-mono text-[12px] leading-relaxed text-indigo-200/90 custom-scrollbar">
            <pre className="whitespace-pre"><code>{templates[selectedTech].code}</code></pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoilerplateGenerator;    