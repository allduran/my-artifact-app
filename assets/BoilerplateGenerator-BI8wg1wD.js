import{a as e,n as t,r as n,t as r}from"./jsx-runtime-4J44a5Iv.js";import{t as i}from"./box-wLLQN4xm.js";import{t as a}from"./check-CVRQdeRr.js";import{t as o}from"./copy-CFDHcswu.js";import{t as s}from"./smartphone--oW8Ee20.js";import{t as c}from"./zap-ZBdtphCy.js";var l=t(`cloud`,[[`path`,{d:`M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z`,key:`p7xjir`}]]),u=t(`cpu`,[[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M17 20v2`,key:`1rnc9c`}],[`path`,{d:`M17 2v2`,key:`11trls`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M2 17h2`,key:`7oei6x`}],[`path`,{d:`M2 7h2`,key:`asdhe0`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`M20 17h2`,key:`1fpfkl`}],[`path`,{d:`M20 7h2`,key:`1o8tra`}],[`path`,{d:`M7 20v2`,key:`4gnj0m`}],[`path`,{d:`M7 2v2`,key:`1i4yhu`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,key:`1vbyd7`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`,key:`z9xiuo`}]]),d=t(`terminal`,[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]),f=e(n(),1),p=r(),m=()=>{let[e,t]=(0,f.useState)(`Dataverse Custom API`),[n,r]=(0,f.useState)(!1),m={"Dataverse Custom API":{icon:(0,p.jsx)(c,{size:18}),lang:`csharp`,desc:`Plugin base para respaldar una Custom API en Dataverse`,code:`using System;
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
}`},"Azure Func (Dataverse)":{icon:(0,p.jsx)(l,{size:18}),lang:`csharp`,desc:`Función C# (Isolated Process) con conexión a Dataverse`,code:`using Microsoft.Azure.Functions.Worker;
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
}`},".NET MAUI Page":{icon:(0,p.jsx)(s,{size:18}),lang:`xml`,desc:`Estructura XAML y Code-Behind para MAUI Page`,code:`<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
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
}`},"Unity C# (Pro)":{icon:(0,p.jsx)(u,{size:18}),lang:`csharp`,desc:`MonoBehaviour base con Singleton Pattern y asincronía`,code:`using UnityEngine;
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
}`},"Blender Python":{icon:(0,p.jsx)(i,{size:18}),lang:`python`,desc:`Script de automatización de mallas y materiales`,code:`import bpy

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
    run_script()`}};return(0,p.jsxs)(`div`,{className:`w-full h-full bg-slate-50 flex flex-col md:flex-row rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm`,children:[(0,p.jsxs)(`div`,{className:`w-full md:w-64 bg-slate-50 p-6 border-r border-slate-100 flex flex-col shrink-0`,children:[(0,p.jsxs)(`div`,{className:`flex items-center gap-2 mb-8 p-2 bg-indigo-50 border border-indigo-100 rounded-2xl`,children:[(0,p.jsx)(d,{size:20,className:`text-indigo-600`}),(0,p.jsx)(`span`,{className:`text-[10px] font-black uppercase tracking-widest text-slate-800`,children:`Boilerplate Gen`})]}),(0,p.jsx)(`div`,{className:`space-y-1 overflow-y-auto custom-scrollbar-sidebar`,children:Object.keys(m).map(n=>(0,p.jsxs)(`button`,{onClick:()=>t(n),className:`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left ${e===n?`bg-white shadow-sm border border-slate-200 text-indigo-600`:`text-slate-500 hover:bg-slate-100`}`,children:[m[n].icon,(0,p.jsx)(`span`,{className:`text-xs font-bold uppercase tracking-tight`,children:n})]},n))})]}),(0,p.jsxs)(`div`,{className:`flex-1 p-6 md:p-8 bg-white flex flex-col min-w-0`,children:[(0,p.jsxs)(`div`,{className:`flex items-center justify-between mb-6 gap-4`,children:[(0,p.jsxs)(`div`,{className:`min-w-0`,children:[(0,p.jsx)(`h2`,{className:`text-lg font-black text-slate-800 truncate`,children:e}),(0,p.jsx)(`p`,{className:`text-[11px] text-slate-400 font-medium truncate`,children:m[e].desc})]}),(0,p.jsxs)(`button`,{onClick:()=>{navigator.clipboard.writeText(m[e].code),r(!0),setTimeout(()=>r(!1),2e3)},className:`shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-black text-[10px] transition-all active:scale-95 ${n?`bg-emerald-500 text-white shadow-lg shadow-emerald-100`:`bg-indigo-600 text-white shadow-lg shadow-indigo-100`}`,children:[n?(0,p.jsx)(a,{size:14}):(0,p.jsx)(o,{size:14}),n?`¡COPIADO!`:`COPIAR`]})]}),(0,p.jsxs)(`div`,{className:`flex-1 bg-slate-900 rounded-3xl overflow-hidden flex flex-col shadow-inner`,children:[(0,p.jsxs)(`div`,{className:`flex items-center justify-between px-6 py-3 bg-slate-800/50 border-b border-slate-800`,children:[(0,p.jsxs)(`div`,{className:`flex gap-1.5`,children:[(0,p.jsx)(`div`,{className:`w-2 h-2 rounded-full bg-red-500/20`}),(0,p.jsx)(`div`,{className:`w-2 h-2 rounded-full bg-amber-500/20`}),(0,p.jsx)(`div`,{className:`w-2 h-2 rounded-full bg-emerald-500/20`})]}),(0,p.jsxs)(`span`,{className:`text-[9px] font-bold text-slate-600 uppercase tracking-widest`,children:[`source_code.`,m[e].lang===`csharp`?`cs`:m[e].lang===`python`?`py`:`xml`]})]}),(0,p.jsx)(`div`,{className:`p-6 overflow-auto flex-1 font-mono text-[12px] leading-relaxed text-indigo-200/90 custom-scrollbar`,children:(0,p.jsx)(`pre`,{className:`whitespace-pre`,children:(0,p.jsx)(`code`,{children:m[e].code})})})]})]})]})};export{m as default};