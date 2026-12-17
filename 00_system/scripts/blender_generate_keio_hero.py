"""
慶桜学院HP向け オリジナル3Dモデル「八の字スパイラル」自動生成＆GLB書き出しスクリプト

- 元ファイル（編集用・Git除外）: /Users/k.o/慶桜学院HP作成/assets_raw/keio-hero.blend
- Web配信用（Draco圧縮GLB）    : /Users/k.o/慶桜学院HP作成/web/public/models/keio-hero.glb

【安全設計】
- ネットワーク通信は一切行わない。
- 出力先はプロジェクト配下の許可されたディレクトリに固定。
"""

import math
import os
import bpy
from mathutils import Vector

RAW_DIR = "/Users/k.o/慶桜学院HP作成/assets_raw"
EXPORT_DIR = "/Users/k.o/慶桜学院HP作成/web/public/models"
BLEND_PATH = os.path.join(RAW_DIR, "keio-hero.blend")
GLB_PATH = os.path.join(EXPORT_DIR, "keio-hero.glb")

TOTAL_FRAMES = 120
FPS = 30


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_material(
    name: str,
    base_color: tuple,
    metallic: float = 0.7,
    roughness: float = 0.22,
    emission_color: tuple = (0.0, 0.0, 0.0, 1.0),
    emission_strength: float = 0.0,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = base_color
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = emission_color
        elif "Emission" in bsdf.inputs:
            bsdf.inputs["Emission"].default_value = emission_color
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def lemniscate_point(t: float, scale: float, depth: float) -> Vector:
    denom = 1.0 + math.sin(t) ** 2
    x = (scale * math.cos(t)) / denom
    y = (scale * math.sin(t) * math.cos(t)) / denom
    z = math.sin(t * 2.0) * depth
    return Vector((x, z, y))  # Blender Z-up -> glTF Y-up で正面に美しく映える配置


def create_spiral_tube(
    name: str,
    scale: float,
    depth: float,
    phase: float,
    bevel_depth: float,
    mat: bpy.types.Material,
    steps: int = 96,
) -> bpy.types.Object:
    curve_data = bpy.data.curves.new(name=f"{name}_Curve", type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.resolution_u = 6
    curve_data.bevel_depth = bevel_depth
    curve_data.bevel_resolution = 6

    spline = curve_data.splines.new("POLY")
    spline.points.add(steps - 1)
    for i in range(steps):
        t = (i / steps) * math.pi * 2.0 + phase
        pt = lemniscate_point(t, scale, depth)
        spline.points[i].co = (pt.x, pt.y, pt.z, 1.0)
    spline.use_cyclic_u = True

    obj = bpy.data.objects.new(name, curve_data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def animate_orbiting_orb(
    name: str,
    radius: float,
    scale: float,
    depth: float,
    phase_start: float,
    direction: float,
    mat: bpy.types.Material,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=20, ring_count=12, radius=radius, location=(0, 0, 0)
    )
    orb = bpy.context.active_object
    orb.name = name
    orb.data.materials.append(mat)
    bpy.ops.object.shade_smooth()

    for frame in range(1, TOTAL_FRAMES + 2, 3):
        progress = (frame - 1) / TOTAL_FRAMES
        t = direction * progress * math.pi * 2.0 + phase_start
        pt = lemniscate_point(t, scale, depth)
        orb.location = pt
        orb.keyframe_insert(data_path="location", frame=frame)

    return orb


def build_keio_hero_scene() -> None:
    clear_scene()
    scene = bpy.context.scene
    scene.render.fps = FPS
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES

    # ブランドカラーに基づく PBR マテリアル
    mat_sapphire = make_pbr_material(
        "Keio_Sapphire_Spiral",
        base_color=(0.14, 0.38, 0.88, 1.0),
        metallic=0.78,
        roughness=0.18,
        emission_color=(0.25, 0.56, 0.98, 1.0),
        emission_strength=0.65,
    )
    mat_gold = make_pbr_material(
        "Keio_Gold_Spiral",
        base_color=(0.96, 0.68, 0.12, 1.0),
        metallic=0.85,
        roughness=0.20,
        emission_color=(0.98, 0.72, 0.18, 1.0),
        emission_strength=0.75,
    )
    mat_crystal = make_pbr_material(
        "Keio_Core_Crystal",
        base_color=(0.82, 0.92, 1.0, 1.0),
        metallic=0.65,
        roughness=0.12,
        emission_color=(0.45, 0.75, 1.0, 1.0),
        emission_strength=0.55,
    )
    mat_orb_gold = make_pbr_material(
        "Keio_Orb_Gold",
        base_color=(1.0, 0.78, 0.25, 1.0),
        metallic=0.3,
        roughness=0.15,
        emission_color=(1.0, 0.72, 0.15, 1.0),
        emission_strength=1.6,
    )
    mat_orb_cyan = make_pbr_material(
        "Keio_Orb_Cyan",
        base_color=(0.30, 0.78, 1.0, 1.0),
        metallic=0.3,
        roughness=0.15,
        emission_color=(0.22, 0.74, 0.98, 1.0),
        emission_strength=1.5,
    )
    mat_halo = make_pbr_material(
        "Keio_Halo_Ring",
        base_color=(0.68, 0.82, 0.98, 1.0),
        metallic=0.9,
        roughness=0.22,
        emission_color=(0.40, 0.65, 0.98, 1.0),
        emission_strength=0.3,
    )

    # ルート親オブジェクト（全体が優雅に呼吸・揺動するループアニメーション）
    root = bpy.data.objects.new("Keio_Spiral_Root", None)
    bpy.context.collection.objects.link(root)

    # 1. 系統学習メイン螺旋（サファイア）
    spiral_primary = create_spiral_tube(
        "Spiral_Systematic_Sapphire",
        scale=2.25,
        depth=0.48,
        phase=0.0,
        bevel_depth=0.058,
        mat=mat_sapphire,
    )
    spiral_primary.parent = root

    # 2. 探究学習サブ螺旋（ゴールド）
    spiral_secondary = create_spiral_tube(
        "Spiral_Inquiry_Gold",
        scale=2.25,
        depth=-0.42,
        phase=math.pi / 6.0,
        bevel_depth=0.030,
        mat=mat_gold,
    )
    spiral_secondary.parent = root

    # 3. 中央クリスタルコア（系統と探究の結節点）
    bpy.ops.mesh.primitive_ico_sphere_add(
        subdivisions=1, radius=0.28, location=(0, 0, 0)
    )
    core = bpy.context.active_object
    core.name = "Keio_Core_Crystal"
    core.data.materials.append(mat_crystal)
    core.parent = root

    for frame, angle in [(1, 0.0), (61, math.pi), (TOTAL_FRAMES + 1, math.pi * 2.0)]:
        core.rotation_euler = (angle * 0.5, angle * 0.25, angle)
        core.keyframe_insert(data_path="rotation_euler", frame=frame)

    # 4. 外周ハローリング（洗練された傾斜軌道）
    bpy.ops.mesh.primitive_torus_add(
        major_segments=64,
        minor_segments=12,
        major_radius=2.55,
        minor_radius=0.016,
        location=(0, 0, 0),
    )
    halo = bpy.context.active_object
    halo.name = "Keio_Orbital_Halo"
    halo.data.materials.append(mat_halo)
    bpy.ops.object.shade_smooth()
    halo.parent = root

    for frame, t_ratio in [(1, 0.0), (61, 0.5), (TOTAL_FRAMES + 1, 1.0)]:
        ang = t_ratio * math.pi * 2.0
        halo.rotation_euler = (
            math.radians(68.0) + math.sin(ang) * 0.12,
            math.cos(ang) * 0.18,
            ang,
        )
        halo.keyframe_insert(data_path="rotation_euler", frame=frame)

    # 5. 軌道上を循環する光ノード（2基）
    orb1 = animate_orbiting_orb(
        "Keio_Orb_Inquiry",
        radius=0.11,
        scale=2.25,
        depth=0.48,
        phase_start=0.0,
        direction=1.0,
        mat=mat_orb_gold,
    )
    orb1.parent = root

    orb2 = animate_orbiting_orb(
        "Keio_Orb_Systematic",
        radius=0.09,
        scale=2.25,
        depth=-0.42,
        phase_start=math.pi,
        direction=-1.0,
        mat=mat_orb_cyan,
    )
    orb2.parent = root

    # カーブをメッシュへ変換して Draco 圧縮の効きと互換性を最大化
    bpy.ops.object.select_all(action="DESELECT")
    for obj in [spiral_primary, spiral_secondary]:
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.convert(target="MESH")
        bpy.ops.object.shade_smooth()
        obj.select_set(False)

    # 全アニメーションカーブをリニア補間にして継ぎ目のないループにする
    for action in bpy.data.actions:
        if hasattr(action, "fcurves"):
            for fcurve in action.fcurves:
                for kp in fcurve.keyframe_points:
                    kp.interpolation = "LINEAR"

    # 元ファイル (.blend) を assets_raw/ へ保存（Git 除外領域）
    os.makedirs(RAW_DIR, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)
    print(f"[OK] Blender 元ファイルを保存しました: {BLEND_PATH}")

    # Web 配信用 Draco 圧縮 .glb を /web/public/models/ へ書き出し
    os.makedirs(EXPORT_DIR, exist_ok=True)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(
        filepath=GLB_PATH,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_animations=True,
        export_cameras=False,
        export_lights=False,
    )

    size_kb = os.path.getsize(GLB_PATH) / 1024.0
    print(f"[OK] Web 最適化 GLB を書き出しました: {GLB_PATH} ({size_kb:.1f} KB)")


if __name__ == "__main__":
    build_keio_hero_scene()
